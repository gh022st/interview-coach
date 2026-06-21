"use client";

export default function TypingIndicator() {
  return (
    <div className="flex items-start gap-3 mb-4 animate-fade-in">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white text-xs font-bold shadow-md">
        IC
      </div>
      <div className="bg-surface-card border border-surface-border rounded-2xl rounded-tl-md px-4 py-3.5 shadow-md">
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-2 h-2 rounded-full bg-brand-400"
              style={{
                animation: "pulseDot 1.4s ease-in-out infinite",
                animationDelay: `${i * 0.2}s`,
              }}
            />
          ))}
          <span className="text-slate-500 text-xs ml-1.5">Analyzing your answer…</span>
        </div>
      </div>
    </div>
  );
}
