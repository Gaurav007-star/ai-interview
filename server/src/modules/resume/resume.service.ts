// Import the library file directly. The package entry point runs a debug
// block when `module.parent` is unavailable (as in Vercel's bundle), which
// tries to read a test PDF that is not deployed.
import pdfParse from "pdf-parse/lib/pdf-parse.js";
import ResumeModel from "./resume.model";
import { CreateResumeDTO } from "./resume.dto";
import { uploadResume } from "../../services/cloudinary.service";
import createHttpError from "http-errors";

const createResume = async (
  data: CreateResumeDTO,
  file: Express.Multer.File,
) => {
  // Extract PDF text
  const pdf = await pdfParse(file.buffer);

  // Upload PDF to Cloudinary
  const base64 = `data:${file.mimetype};base64,${file.buffer.toString(
    "base64",
  )}`;

  const uploadedFile = await uploadResume(base64);

  // Save Resume
  const resume = await ResumeModel.create({
    ...data,
    fileName: file.originalname,
    fileUrl: uploadedFile.secure_url,
    extractedText: pdf.text,
  });

  return resume;
};

const getResumeById = async (resumeId: string) => {
  return await ResumeModel.findById(resumeId);
};

const getMyResume = async (userId: string) => {
  const resume = await ResumeModel.findOne({
    owner: userId,
  }).sort({
    createdAt: -1,
  });

  if (!resume) {
    throw createHttpError(404, "Resume not found");
  }

  return resume;
};

const deleteResumesByOwner = async (userId: string) => {
  return await ResumeModel.deleteMany({ owner: userId });
};

export { createResume, getResumeById, getMyResume, deleteResumesByOwner };
