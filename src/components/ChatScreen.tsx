"use client";

import { useEffect, useRef } from "react";
import type { InterviewSession, AnswerScore } from "@/types";
import type { Message } from "@/types";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";
import ChatInput from "./ChatInput";
import ProgressBar from "./ProgressBar";

interface ChatScreenProps {
  session: InterviewSession;
  messages: Message[];
  isTyping: boolean;
  scores: AnswerScore[];
  onSubmitAnswer: (answer: string) => void;
  onReset: () => void;
  // Voice
  transcript: string;
  interimTranscript: string;
  isListening: boolean;
  isSpeaking: boolean;
  voiceEnabled: boolean;
  recognitionSupported: boolean;
  synthesisSupported: boolean;
  onStartListening: () => void;
  onStopListening: () => void;
  onToggleVoice: () => void;
  onCancelSpeech: () => void;
  onClearTranscript: () => void;
}

export default function ChatScreen({
  session,
  messages,
  isTyping,
  scores,
  onSubmitAnswer,
  onReset,
  transcript,
  interimTranscript,
  isListening,
  isSpeaking,
  voiceEnabled,
  recognitionSupported,
  synthesisSupported,
  onStartListening,
  onStopListening,
  onToggleVoice,
  onCancelSpeech,
  onClearTranscript,
}: ChatScreenProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);

  // Auto-scroll on new messages / typing
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const avgScore =
    scores.length > 0
      ? scores.reduce((s, a) => s + a.score, 0) / scores.length
      : undefined;

  return (
    <div className="h-screen flex flex-col bg-surface">
      <ProgressBar
        current={session.currentQuestionIndex + 1}
        total={session.questions.length}
        position={session.position}
        isComplete={session.isComplete}
        onReset={onReset}
        averageScore={avgScore}
      />

      {/* Messages */}
      <div
        ref={messagesRef}
        className="flex-1 overflow-y-auto px-4 py-6 md:px-6"
        style={{ scrollbarWidth: "thin", scrollbarColor: "#2d3152 transparent" }}
      >
        <div className="max-w-3xl mx-auto">
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}
          {isTyping && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>
      </div>

      {/* Input */}
      <div className="max-w-3xl mx-auto w-full">
        <ChatInput
          onSubmit={onSubmitAnswer}
          isTyping={isTyping}
          isComplete={session.isComplete}
          transcript={transcript}
          interimTranscript={interimTranscript}
          isListening={isListening}
          isSpeaking={isSpeaking}
          voiceEnabled={voiceEnabled}
          recognitionSupported={recognitionSupported}
          synthesisSupported={synthesisSupported}
          onStartListening={onStartListening}
          onStopListening={onStopListening}
          onToggleVoice={onToggleVoice}
          onCancelSpeech={onCancelSpeech}
          onClearTranscript={onClearTranscript}
        />
      </div>
    </div>
  );
}
