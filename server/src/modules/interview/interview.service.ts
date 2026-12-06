import { Types } from "mongoose";
import createHttpError from "http-errors";

import InterviewModel from "./interview.model";
import { CreateInterviewDTO } from "./interview.dto";
import { InterviewPlan } from "./interview.types";

import { getResumeById } from "../resume/resume.service";
import { deleteQuestionsByInterviews } from "../question/question.service";
import { deleteAnswersByInterviews } from "../answer/answer.service";

const validateResumeOwnership = async (
  resumeId: Types.ObjectId,
  ownerId: Types.ObjectId,
) => {
  const resume = await getResumeById(resumeId.toString());

  if (!resume) {
    throw createHttpError(404, "Resume not found.");
  }

  if (resume.owner.toString() !== ownerId.toString()) {
    throw createHttpError(403, "Access denied.");
  }

  return resume;
};

const createInterview = async (data: CreateInterviewDTO) => {
  const activeInterview = await InterviewModel.findOne({
    owner: data.owner,
    status: {
      $in: ["pending", "in_progress"],
    },
  });

  if (activeInterview) {
    throw createHttpError(409, "An active interview already exists.");
  }

  switch (data.mode) {
    case "resume":
      if (!data.resume) {
        throw createHttpError(400, "Resume is required for this interview mode.");
      }

      await validateResumeOwnership(data.resume, data.owner);
      break;

    case "skills":
      if (!data.skills.length) {
        throw createHttpError(400, "At least one skill is required.");
      }
      break;

    case "mixed":
      if (!data.resume) {
        throw createHttpError(400, "Resume is required for this interview mode.");
      }

      await validateResumeOwnership(data.resume, data.owner);

      if (!data.skills.length) {
        throw createHttpError(400, "At least one skill is required.");
      }
      break;

    case "hr":
      if (!data.experienceLevel) {
        throw createHttpError(400, "Experience level is required.");
      }
      break;
  }

  return await InterviewModel.create(data);
};

const getMyInterviews = async (userId: string) => {
  return await InterviewModel.find({
    owner: userId,
  }).sort({
    createdAt: -1,
  });
};

const getInterviewById = async (interviewId: string, userId: string) => {
  if (!Types.ObjectId.isValid(interviewId)) {
    throw createHttpError(400, "Invalid interview ID.");
  }

  const interview = await InterviewModel.findById(interviewId);

  if (!interview) {
    throw createHttpError(404, "Interview not found.");
  }

  if (interview.owner.toString() !== userId) {
    throw createHttpError(403, "Access denied.");
  }

  return interview;
};

const startInterview = async (interviewId: string, userId: string) => {
  const interview = await getInterviewById(interviewId, userId);

  if (interview.status !== "pending" && interview.status !== "in_progress") {
    switch (interview.status) {
      case "completed":
        throw createHttpError(400, "Interview is already completed.");
      case "cancelled":
        throw createHttpError(400, "Interview has been cancelled.");
      default:
        throw createHttpError(400, "Interview cannot be started.");
    }
  }

  return interview;
};

const saveInterviewContent = async (
  interviewId: string,
  content: {
    interviewPlan: InterviewPlan;
    welcomeMessage: string;
  },
) => {
  const interview = await InterviewModel.findById(interviewId);

  if (!interview) {
    throw createHttpError(404, "Interview not found.");
  }

  interview.interviewPlan = content.interviewPlan;
  interview.welcomeMessage = content.welcomeMessage;

  await interview.save();

  return interview;
};

const markInterviewStarted = async (interviewId: string) => {
  const interview = await InterviewModel.findById(interviewId);

  if (!interview) {
    throw createHttpError(404, "Interview not found.");
  }

  interview.status = "in_progress";
  interview.startedAt = new Date();

  await interview.save();

  return interview;
};

const completeInterview = async (interviewId: string) => {
  const interview = await InterviewModel.findById(interviewId);

  if (!interview) {
    throw createHttpError(404, "Interview not found.");
  }

  interview.status = "completed";
  interview.endedAt = new Date();

  await interview.save();

  return interview;
};

const cancelInterview = async (interviewId: string) => {
  const interview = await InterviewModel.findById(interviewId);

  if (!interview) {
    throw createHttpError(404, "Interview not found.");
  }

  interview.status = "cancelled";
  interview.endedAt = new Date();

  await interview.save();

  return interview;
};

const getInterviewIdsByOwner = async (userId: string) => {
  const interviews = await InterviewModel.find(
    { owner: userId },
    { _id: 1 },
  ).lean();

  return interviews.map((i) => i._id);
};

const deleteInterviewsByOwner = async (userId: string) => {
  return await InterviewModel.deleteMany({ owner: userId });
};

/**
 * Hard-delete a single interview the user owns.
 * Only allowed on pending/in_progress interviews — completed data is kept.
 * Cascades: deletes all questions and answers for the interview.
 */
const deleteInterviewById = async (interviewId: string, userId: string) => {
  const interview = await getInterviewById(interviewId, userId);

  if (interview.status === "completed") {
    throw createHttpError(
      400,
      "A completed interview cannot be deleted.",
    );
  }

  const id = new Types.ObjectId(interviewId);

  // Cascade: remove answers first (they reference questions), then questions
  await deleteAnswersByInterviews([id]);
  await deleteQuestionsByInterviews([id]);
  await InterviewModel.findByIdAndDelete(interviewId);

  return { deleted: true };
};

export {
  createInterview,
  getMyInterviews,
  getInterviewById,
  startInterview,
  saveInterviewContent,
  markInterviewStarted,
  completeInterview,
  cancelInterview,
  getInterviewIdsByOwner,
  deleteInterviewsByOwner,
  deleteInterviewById,
};
