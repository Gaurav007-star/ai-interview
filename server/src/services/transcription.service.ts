import Groq, { toFile } from "groq-sdk";
import createHttpError from "http-errors";

import { config } from "../config/config";

const groq = new Groq({
    apiKey: config.groqApiKey,
    timeout: 30_000,
    maxRetries: 2,
});

interface TranscribeAudioOptions {
    buffer: Buffer;
    filename: string;
}

// Biases Whisper toward the vocabulary it'll actually encounter here —
// this measurably helps with technical terms (framework names, jargon)
// that a generic transcription pass tends to mishear.
const CONTEXT_PROMPT =
    "This is a spoken answer in a technical or behavioral job interview. " +
    "It may include software engineering, programming, or technology terminology.";

const transcribeAudio = async ({
    buffer,
    filename,
}: TranscribeAudioOptions): Promise<string> => {
    try {
        const transcription = await groq.audio.transcriptions.create({
            file: await toFile(buffer, filename),
            model: "whisper-large-v3-turbo",
            language: "en",
            prompt: CONTEXT_PROMPT,
        });

        const text = transcription.text?.trim();

        if (!text) {
            throw createHttpError(
                422,
                "Could not transcribe any speech from the recording.",
            );
        }

        return text;
    } catch (error) {
        if (createHttpError.isHttpError(error)) {
            throw error;
        }

        console.error("Groq Transcription Error:", error);
        throw createHttpError(500, "Failed to transcribe audio.");
    }
};

export { transcribeAudio };