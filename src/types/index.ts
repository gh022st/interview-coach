export type MessageRole = "user" | "assistant" | "system";

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
  score?: AnswerScore;
}

export interface AnswerScore {
  score: number;
  strengths: string[];
  improvements: string[];
  suggestedAnswer: string;
}

export interface Question {
  id: string;
  category: QuestionCategory;
  text: string;
  keywords: string[];
  followUp?: string;
}

export type QuestionCategory =
  | "introduction"
  | "motivation"
  | "strengths"
  | "weaknesses"
  | "teamwork"
  | "leadership"
  | "conflict"
  | "problem-solving"
  | "technical"
  | "career-goals"
  | "behavioral"
  | "situational";

export interface InterviewSession {
  position: string;
  jobDescription: string;
  questions: Question[];
  currentQuestionIndex: number;
  messages: Message[];
  startedAt: Date;
  isComplete: boolean;
}

export interface SpeechState {
  isListening: boolean;
  isSpeaking: boolean;
  voiceEnabled: boolean;
  transcript: string;
  interimTranscript: string;
  supported: boolean;
}
