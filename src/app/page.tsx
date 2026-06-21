"use client";

import { useEffect, useRef } from "react";
import SetupScreen from "@/components/SetupScreen";
import ChatScreen from "@/components/ChatScreen";
import { useInterview } from "@/hooks/useInterview";
import { useSpeech } from "@/hooks/useSpeech";

export default function Home() {
  const {
    session,
    messages,
    isTyping,
    scores,
    startInterview,
    submitAnswer,
    resetInterview,
  } = useInterview();

  const {
    isListening,
    isSpeaking,
    voiceEnabled,
    transcript,
    interimTranscript,
    recognitionSupported,
    synthesisSupported,
    startListening,
    stopListening,
    speak,
    cancelSpeech,
    toggleVoice,
    clearTranscript,
  } = useSpeech();

  const lastSpokenIdRef = useRef<string | null>(null);

  // Speak new assistant messages
  useEffect(() => {
    if (!voiceEnabled || messages.length === 0) return;
    const lastMsg = messages[messages.length - 1];
    if (
      lastMsg.role === "assistant" &&
      lastMsg.id !== lastSpokenIdRef.current
    ) {
      lastSpokenIdRef.current = lastMsg.id;
      // Speak a trimmed version to avoid speaking huge feedback blocks
      const shortened = lastMsg.content.length > 600
        ? lastMsg.content.slice(0, 600) + "..."
        : lastMsg.content;
      speak(shortened);
    }
  }, [messages, voiceEnabled, speak]);

  // Cancel speech when user starts listening
  useEffect(() => {
    if (isListening) {
      cancelSpeech();
    }
  }, [isListening, cancelSpeech]);

  if (!session) {
    return <SetupScreen onStart={startInterview} />;
  }

  return (
    <ChatScreen
      session={session}
      messages={messages}
      isTyping={isTyping}
      scores={scores}
      onSubmitAnswer={submitAnswer}
      onReset={resetInterview}
      transcript={transcript}
      interimTranscript={interimTranscript}
      isListening={isListening}
      isSpeaking={isSpeaking}
      voiceEnabled={voiceEnabled}
      recognitionSupported={recognitionSupported}
      synthesisSupported={synthesisSupported}
      onStartListening={startListening}
      onStopListening={stopListening}
      onToggleVoice={toggleVoice}
      onCancelSpeech={cancelSpeech}
      onClearTranscript={clearTranscript}
    />
  );
}
