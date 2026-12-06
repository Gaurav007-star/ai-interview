import { Types } from "mongoose";
import createHttpError from "http-errors";

import FeedbackReportModel from "./feedback.model";
import { CreateFeedbackReportDTO } from "./feedback.dto";

const getReportByInterview = async (interviewId: string) => {
    if (!Types.ObjectId.isValid(interviewId)) {
        throw createHttpError(400, "Invalid interview ID.");
    }

    return await FeedbackReportModel.findOne({ interview: interviewId });
};

const createReport = async (data: CreateFeedbackReportDTO) => {
    return await FeedbackReportModel.create(data);
};

const deleteReportsByInterviews = async (interviewIds: Types.ObjectId[]) => {
    return await FeedbackReportModel.deleteMany({ interview: { $in: interviewIds } });
};

export { getReportByInterview, createReport, deleteReportsByInterviews };