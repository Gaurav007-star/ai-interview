import express from "express";

import auth from "../../middleware/auth";
import uploadAudio from "../../config/multerAudio";

import { transcribe } from "./transcription.controller";

const transcriptionRouter = express.Router();

transcriptionRouter.post("/", auth, uploadAudio.single("audio"), transcribe);

export default transcriptionRouter;