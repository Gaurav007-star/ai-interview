import { NextFunction, Request, Response } from "express";
import bcrypt from "bcrypt";
import createHttpError from "http-errors";
import userModel from "./user.model";
import { sign } from "jsonwebtoken";
import { config } from "../../config/config";
import { IUser, UserDocument } from "./user.types";
import { AuthRequest } from "../../types/authRequest";

import {
  getInterviewIdsByOwner,
  deleteInterviewsByOwner,
} from "../interview/interview.service";
import { deleteQuestionsByInterviews } from "../question/question.service";
import { deleteAnswersByInterviews } from "../answer/answer.service";
import { deleteReportsByInterviews } from "../feedback/feedback.service";
import { deleteResumesByOwner } from "../resume/resume.service";

// Register user code
const createUser = async (req: Request, res: Response, next: NextFunction) => {
  const { name, email, password } = req.body;
  // validation
  if (!name || !email || !password) {
    const error = createHttpError(400, "All fields are required");

    return next(error);
  }

  try {
    //   Database call
    const user = await userModel.findOne({
      email,
    });

    if (user) {
      const error = createHttpError(400, "User already exists.");

      return next(error);
    }
  } catch (error) {
    return next(error);
  }

  //   password -> hash
  const hashedPassword = await bcrypt.hash(password, 10);

  let newUser: UserDocument;

  try {
    newUser = await userModel.create({
      name,
      email,
      password: hashedPassword,
    });
  } catch (error) {
    return next(error);
  }

  try {
    // Token generation JWT
    const token = sign({ sub: newUser._id }, config.jwtSecretKey as string, {
      expiresIn: "7d",
    });

    // response
    res.status(201).json({ accessToken: token });
  } catch (error) {
    return next(error);
  }
};

// Login Logic
const loginUser = async (req: Request, res: Response, next: NextFunction) => {
  const { email, password } = req.body;

  // validation
  if (!email || !password) {
    const error = createHttpError(400, "All fields are required");

    return next(error);
  }
  let user: UserDocument | null;
  // Find User
  try {
    user = await userModel.findOne({ email });

    if (!user) {
      return next(createHttpError(401, "Invalid email or password"));
    }
  } catch (error) {
    return next(error);
  }

  try {
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return next(createHttpError(401, "Invalid email or password"));
    }
  } catch (error) {
    return next(error);
  }

  try {
    // create accesstoken
    const token = sign({ sub: user._id }, config.jwtSecretKey as string, {
      expiresIn: "7d",
    });

    res.status(200).json({ accessToken: token });
  } catch (error) {
    return next(error);
  }
};

const getCurrentUser = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = req.user.toObject();

    delete user.password;

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    return next(error);
  }
};

// Delete user and all associated data (cascade)
const deleteUser = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.user._id.toString();

    // Step 1: Get all interview IDs owned by this user — needed for the
    // child-collection deletes below (questions, answers, feedback reports).
    const interviewIds = await getInterviewIdsByOwner(userId);

    // Step 2: Delete all child documents tied to those interviews.
    // These run in parallel since they are independent of each other.
    if (interviewIds.length > 0) {
      await Promise.all([
        deleteQuestionsByInterviews(interviewIds),
        deleteAnswersByInterviews(interviewIds),
        deleteReportsByInterviews(interviewIds),
      ]);
    }

    // Step 3: Delete all interviews owned by this user.
    await deleteInterviewsByOwner(userId);

    // Step 4: Delete all resumes owned by this user.
    await deleteResumesByOwner(userId);

    // Step 5: Delete the user document itself.
    await userModel.findByIdAndDelete(userId);

    res.status(200).json({
      success: true,
      message: "Account deleted successfully.",
    });
  } catch (error) {
    return next(error);
  }
};

export { createUser, loginUser, getCurrentUser, deleteUser };
