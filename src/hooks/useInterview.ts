"use client";

import { useState, useCallback, useRef } from "react";
import type { Message, InterviewSession, AnswerScore, Question } from "@/types";
import { selectQuestionsForInterview } from "@/lib/questions";
import { scoreAnswer } from "@/lib/scorer";
import {
  generateWelcomeMessage,
  generateFeedbackMessage,
  generateCompletionMessage,
} from "@/lib/responses";

function uid(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

interface UseInterviewReturn {
  session: InterviewSession | null;
  messages: Message[];
  isTyping: boolean;
  scores: AnswerScore[];
  currentQuestion: Question | null;
  startInterview: (position: string, jobDescription: string) => void;
  submitAnswer: (answer: string) => Promise<void>;
  resetInterview: () => void;
}

const TYPING_DELAY = 1200;

export function useInterview(): UseInterviewReturn {
  const [session, setSession] = useState<InterviewSession | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [scores, setScores] = useState<AnswerScore[]>([]);
  const scoresRef = useRef<AnswerScore[]>([]);

  const addMessage = useCallback(
    (role: Message["role"], content: string, score?: AnswerScore): Message => {
      const msg: Message = {
        id: uid(),
        role,
        content,
        timestamp: new Date(),
        score,
      };
      setMessages((prev) => [...prev, msg]);
      return msg;
    },
    []
  );

  const startInterview = useCallback(
    (position: string, jobDescription: string) => {
      const questions = selectQuestionsForInterview(position, jobDescription, 8);
      const newSession: InterviewSession = {
        position,
        jobDescription,
        questions,
        currentQuestionIndex: 0,
        messages: [],
        startedAt: new Date(),
        isComplete: false,
      };
      setSession(newSession);
      setMessages([]);
      setScores([]);
      scoresRef.current = [];

      const welcome = generateWelcomeMessage(position, questions.length);
      const firstQ = `\n\n---\n\n**Question 1 of ${questions.length}:**\n\n**${questions[0].text}**`;

      setMessages([
        {
          id: uid(),
          role: "assistant",
          content: welcome + firstQ,
          timestamp: new Date(),
        },
      ]);
    },
    []
  );

  const submitAnswer = useCallback(
    async (answer: string) => {
      if (!session || session.isComplete) return;

      const trimmed = answer.trim();
      if (!trimmed) return;

      // Add user message
      addMessage("user", trimmed);

      // Typing indicator
      setIsTyping(true);
      await new Promise((r) => setTimeout(r, TYPING_DELAY));

      const currentQ = session.questions[session.currentQuestionIndex];
      const score = scoreAnswer(trimmed, currentQ);

      const newScores = [...scoresRef.current, score];
      scoresRef.current = newScores;
      setScores(newScores);

      const nextIndex = session.currentQuestionIndex + 1;
      const nextQuestion = session.questions[nextIndex] ?? null;
      const isLast = nextIndex >= session.questions.length;

      let feedbackContent: string;
      if (isLast) {
        const scoreBlock = `⭐ **Score: ${score.score}/10**\n\n**Strengths:**\n${score.strengths.map((s) => `• ${s}`).join("\n")}\n\n**Areas to improve:**\n${score.improvements.map((i) => `• ${i}`).join("\n")}\n\n**Stronger answer framework:**\n${score.suggestedAnswer}`;
        feedbackContent =
          scoreBlock +
          "\n\n---\n\n" +
          generateCompletionMessage(newScores, session.position);
      } else {
        feedbackContent = generateFeedbackMessage(
          score,
          nextQuestion,
          nextIndex,
          session.questions.length
        );
      }

      setIsTyping(false);
      addMessage("assistant", feedbackContent, score);

      setSession((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          currentQuestionIndex: isLast ? prev.currentQuestionIndex : nextIndex,
          isComplete: isLast,
        };
      });
    },
    [session, addMessage]
  );

  const resetInterview = useCallback(() => {
    setSession(null);
    setMessages([]);
    setScores([]);
    scoresRef.current = [];
  }, []);

  const currentQuestion =
    session && !session.isComplete
      ? session.questions[session.currentQuestionIndex]
      : null;

  return {
    session,
    messages,
    isTyping,
    scores,
    currentQuestion,
    startInterview,
    submitAnswer,
    resetInterview,
  };
}
