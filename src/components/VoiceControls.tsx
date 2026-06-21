"use client";

interface VoiceControlsProps {
  isListening: boolean;
  isSpeaking: boolean;
  voiceEnabled: boolean;
  recognitionSupported: boolean;
  synthesisSupported: boolean;
  onStartListening: () => void;
  onStopListening: () => void;
  onToggleVoice: () => void;
  onCancelSpeech: () => void;
}

export default function VoiceControls({
  isListening,
  isSpeaking,
  voiceEnabled,
  recognitionSupported,
  synthesisSupported,
  onStartListening,
  onStopListening,
  onToggleVoice,
  onCancelSpeech,
}: VoiceControlsProps) {
  return (
    <div className="flex items-center gap-2">
      {/* Microphone button */}
      {recognitionSupported && (
        <button
          onClick={isListening ? onStopListening : onStartListening}
          title={isListening ? "Stop listening" : "Start voice input"}
          className={`relative w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 ${
            isListening
              ? "bg-red-500 hover:bg-red-600 shadow-lg shadow-red-500/30"
              : "bg-surface-hover hover:bg-surface-border text-slate-400 hover:text-white"
          }`}
        >
          {isListening && (
            <span className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-40" />
          )}
          <MicIcon listening={isListening} />
        </button>
      )}

      {/* Voice output toggle */}
      {synthesisSupported && (
        <>
          {isSpeaking ? (
            <button
              onClick={onCancelSpeech}
              title="Stop speaking"
              className="w-9 h-9 rounded-full flex items-center justify-center bg-brand-600 hover:bg-brand-500 text-white transition-colors"
            >
              <SpeakerStopIcon />
            </button>
          ) : (
            <button
              onClick={onToggleVoice}
              title={voiceEnabled ? "Mute voice output" : "Enable voice output"}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                voiceEnabled
                  ? "bg-surface-hover hover:bg-surface-border text-brand-400"
                  : "bg-surface-hover hover:bg-surface-border text-slate-600"
              }`}
            >
              {voiceEnabled ? <SpeakerOnIcon /> : <SpeakerOffIcon />}
            </button>
          )}
        </>
      )}
    </div>
  );
}

function MicIcon({ listening }: { listening: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={listening ? "white" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="22" />
      <line x1="8" y1="22" x2="16" y2="22" />
    </svg>
  );
}

function SpeakerOnIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
    </svg>
  );
}

function SpeakerOffIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <line x1="23" y1="9" x2="17" y2="15" />
      <line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  );
}

function SpeakerStopIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="6" width="12" height="12" rx="1" />
    </svg>
  );
}
