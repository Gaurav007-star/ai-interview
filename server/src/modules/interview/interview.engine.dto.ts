import { InterviewPlan } from "./interview.types";
import { QuestionSection } from "../question/question.types";

export interface InterviewQuestionDTO {
  id: string;
  order: number;
  questionNumber: number;
  section: QuestionSection;
  question: string;
}

export interface StartInterviewResponseDTO {
  welcomeMessage: string;
  interviewPlan: InterviewPlan;
  firstQuestion: InterviewQuestionDTO;
  totalQuestions: number;
}

export interface SubmitAnswerInput {
  interviewId: string;
  questionId: string;
  transcript: string;
  /** When true the session timer has expired — skip follow-up injection and
   *  force-complete the interview after this answer is evaluated. */
  isTimedOut?: boolean;
}

export interface SubmitAnswerResponseDTO {
  interviewComplete: boolean;
  transitionMessage: string | null;
  nextQuestion: InterviewQuestionDTO | null;
  totalQuestions: number;
}