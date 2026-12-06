import { NextFunction, Response } from "express";
import createHttpError from "http-errors";

import { AuthRequest } from "../../types/authRequest";
import { transcribeAudio } from "../../services/transcription.service";

const transcribe = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction,
) => {
    try {
        if (!req.file) {
            return next(createHttpError(400, "Audio file is required."));
        }

        const text = await transcribeAudio({
            buffer: req.file.buffer,
            filename: req.file.originalname || "recording.webm",
        });

        res.status(200).json({
            success: true,
            text,
        });
    } catch (error) {
        next(error);
    }
};

export { transcribe };