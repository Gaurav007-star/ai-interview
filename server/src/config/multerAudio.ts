import multer from "multer";
import createHttpError from "http-errors";

const storage = multer.memoryStorage();

const uploadAudio = multer({
    storage,
    limits: {
        fileSize: 15 * 1024 * 1024, // 15MB comfortably covers a multi-minute
        // spoken answer; Groq's own hard limit is 25MB.
    },
    fileFilter(req, file, cb) {
        // MediaRecorder's mimetype often carries codec params, e.g.
        // "audio/webm;codecs=opus" — startsWith handles that correctly.
        if (!file.mimetype.startsWith("audio/")) {
            return cb(createHttpError(400, "Only audio files are allowed."));
        }

        cb(null, true);
    },
});

export default uploadAudio;