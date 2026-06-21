"use client";

interface ProgressBarProps {
  current: number;
  total: number;
  position: string;
  isComplete: boolean;
  onReset: () => void;
  averageScore?: number;
}

export default function ProgressBar({
  current,
  total,
  position,
  isComplete,
  onReset,
  averageScore,
}: ProgressBarProps) {
  const progress = isComplete ? 100 : (current / total) * 100;

  return (
    <div className="bg-surface-card border-b border-surface-border px-4 py-3 flex items-center gap-4">
      {/* Left — branding */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white text-xs font-bold">
          IC
        </div>
        <div>
          <p className="text-white text-sm font-semibold leading-none">Interview Coach</p>
          <p className="text-slate-500 text-xs mt-0.5 truncate max-w-[120px]">{position}</p>
        </div>
      </div>

      {/* Middle — progress */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <span className="text-slate-400 text-xs">
            {isComplete ? "Complete" : `Q${current} of ${total}`}
          </span>
          {averageScore !== undefined && (
            <span className={`text-xs font-mono font-semibold ${
              averageScore >= 7 ? "text-green-400" : averageScore >= 5 ? "text-yellow-400" : "text-red-400"
            }`}>
              avg {averageScore.toFixed(1)}/10
            </span>
          )}
        </div>
        <div className="h-1.5 bg-surface rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ${
              isComplete ? "bg-green-500" : "bg-brand-500"
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Right — reset */}
      <button
        onClick={onReset}
        className="flex-shrink-0 text-xs text-slate-500 hover:text-white transition-colors px-2 py-1 rounded-lg hover:bg-surface-hover"
      >
        {isComplete ? "Try again" : "Restart"}
      </button>
    </div>
  );
}
