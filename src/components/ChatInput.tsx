"use client";

import { useState, useEffect, useRef } from "react";
import VoiceControls from "./VoiceControls";

interface ChatInputProps {
  onSubmit: (text: string) => void;
  isTyping: boolean;
  isComplete: boolean;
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

export default function ChatInput({
  onSubmit,
  isTyping,
  isComplete,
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
}: ChatInputProps) {
  const [text, setText] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const isDisabled = isTyping || isComplete;

  // Sync transcript into text box
  useEffect(() => {
    if (transcript) {
      setText(transcript);
    }
  }, [transcript]);

  // Auto-resize textarea
  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = Math.min(ta.scrollHeight, 160) + "px";
  }, [text]);

  const handleSubmit = () => {
    const val = text.trim();
    if (!val || isDisabled) return;
    onSubmit(val);
    setText("");
    onClearTranscript();
    if (textareaRef.current) textareaRef.current.style.height = "auto";
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const displayText = isListening && interimTranscript
    ? text + (text ? " " : "") + interimTranscript
    : text;

  return (
    <div className="border-t border-surface-border bg-surface/80 backdrop-blur-sm p-4">
      {/* Listening indicator */}
      {isListening && (
        <div className="flex items-center gap-2 mb-2 px-1">
          <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
          <span className="text-red-400 text-xs font-mono">
            Listening{interimTranscript ? `: "${interimTranscript.slice(0, 60)}${interimTranscript.length > 60 ? "…" : ""}"` : "…"}
          </span>
        </div>
      )}

      <div className={`flex items-end gap-3 bg-surface-card border rounded-2xl px-4 py-3 transition-all ${
        isListening
          ? "border-red-500/40 shadow-lg shadow-red-500/10"
          : isDisabled
          ? "border-surface-border opacity-60"
          : "border-surface-border focus-within:border-brand-500/40 focus-within:shadow-lg focus-within:shadow-brand-500/10"
      }`}>
        <textarea
          ref={textareaRef}
          value={displayText}
          onChange={(e) => {
            setText(e.target.value);
            onClearTranscript();
          }}
          onKeyDown={handleKeyDown}
          disabled={isDisabled}
          placeholder={
            isComplete
              ? "Interview complete — restart to practice again."
              : isTyping
              ? "Analyzing your answer…"
              : "Type your answer, or use the microphone button…"
          }
          rows={1}
          className="flex-1 bg-transparent text-white placeholder-slate-500 text-sm resize-none focus:outline-none leading-relaxed min-h-[24px] max-h-[160px] overflow-y-auto"
          style={{ scrollbarWidth: "none" }}
        />

        <div className="flex items-center gap-2 flex-shrink-0 pb-0.5">
          <VoiceControls
            isListening={isListening}
            isSpeaking={isSpeaking}
            voiceEnabled={voiceEnabled}
            recognitionSupported={recognitionSupported}
            synthesisSupported={synthesisSupported}
            onStartListening={onStartListening}
            onStopListening={onStopListening}
            onToggleVoice={onToggleVoice}
            onCancelSpeech={onCancelSpeech}
          />

          <button
            onClick={handleSubmit}
            disabled={isDisabled || !text.trim()}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 ${
              !isDisabled && text.trim()
                ? "bg-brand-600 hover:bg-brand-500 text-white shadow-md hover:shadow-brand-500/30 hover:-translate-y-0.5 active:translate-y-0"
                : "bg-surface-hover text-slate-600 cursor-not-allowed"
            }`}
          >
            <SendIcon />
          </button>
        </div>
      </div>

      <p className="text-slate-600 text-xs text-center mt-2">
        Press <kbd className="bg-surface-hover px-1.5 py-0.5 rounded text-slate-500 font-mono text-xs">Enter</kbd> to send · <kbd className="bg-surface-hover px-1.5 py-0.5 rounded text-slate-500 font-mono text-xs">Shift+Enter</kbd> for new line
      </p>
    </div>
  );
}

function SendIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}
