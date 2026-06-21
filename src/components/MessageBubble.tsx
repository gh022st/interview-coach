"use client";

import type { Message } from "@/types";

interface MessageBubbleProps {
  message: Message;
}

function parseMarkdown(text: string): React.ReactNode[] {
  const lines = text.split("\n");
  const elements: React.ReactNode[] = [];
  let key = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Horizontal rule
    if (line.trim() === "---") {
      elements.push(<hr key={key++} className="border-surface-border my-3" />);
      continue;
    }

    // Empty line
    if (line.trim() === "") {
      if (i > 0 && lines[i - 1].trim() !== "" && lines[i - 1].trim() !== "---") {
        elements.push(<div key={key++} className="h-2" />);
      }
      continue;
    }

    // Bullet point
    if (/^[•\-\*]\s/.test(line.trim())) {
      const content = line.trim().replace(/^[•\-\*]\s/, "");
      elements.push(
        <div key={key++} className="flex items-start gap-2 my-0.5">
          <span className="text-brand-400 mt-1 text-xs flex-shrink-0">▸</span>
          <span className="text-slate-200 text-sm leading-relaxed">{renderInline(content)}</span>
        </div>
      );
      continue;
    }

    // Render normal line with inline markdown
    elements.push(
      <div key={key++} className="text-sm leading-relaxed">
        {renderInline(line)}
      </div>
    );
  }

  return elements;
}

function renderInline(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /\*\*(.+?)\*\*|\*(.+?)\*|`(.+?)`/g;
  let last = 0;
  let key = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) {
      parts.push(
        <span key={key++} className="text-slate-200">
          {text.slice(last, match.index)}
        </span>
      );
    }

    if (match[1] !== undefined) {
      parts.push(
        <strong key={key++} className="text-white font-semibold">
          {match[1]}
        </strong>
      );
    } else if (match[2] !== undefined) {
      parts.push(
        <em key={key++} className="text-slate-300 italic">
          {match[2]}
        </em>
      );
    } else if (match[3] !== undefined) {
      parts.push(
        <code
          key={key++}
          className="bg-surface-hover text-brand-300 px-1.5 py-0.5 rounded text-xs font-mono"
        >
          {match[3]}
        </code>
      );
    }

    last = match.index + match[0].length;
  }

  if (last < text.length) {
    parts.push(
      <span key={key++} className="text-slate-200">
        {text.slice(last)}
      </span>
    );
  }

  return parts;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";
  const time = message.timestamp.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

  if (isUser) {
    return (
      <div className="flex justify-end mb-4 animate-slide-up">
        <div className="max-w-[80%] md:max-w-[70%]">
          <div className="bg-brand-600 text-white rounded-2xl rounded-br-md px-4 py-3 shadow-md">
            <p className="text-sm leading-relaxed">{message.content}</p>
          </div>
          <p className="text-slate-600 text-xs text-right mt-1 pr-1">{time}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3 mb-4 animate-slide-up">
      {/* Avatar */}
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white text-xs font-bold shadow-md mt-0.5">
        IC
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-white text-xs font-medium">Interview Coach</span>
          <span className="text-slate-600 text-xs">{time}</span>
        </div>
        <div className="bg-surface-card border border-surface-border rounded-2xl rounded-tl-md px-4 py-3 shadow-md">
          <div className="space-y-0.5">
            {parseMarkdown(message.content)}
          </div>

          {/* Score badge if present */}
          {message.score && (
            <div className="mt-3 pt-3 border-t border-surface-border">
              <div className="flex items-center gap-2">
                <div
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold ${
                    message.score.score >= 8
                      ? "bg-green-500/15 text-green-400 border border-green-500/20"
                      : message.score.score >= 6
                      ? "bg-yellow-500/15 text-yellow-400 border border-yellow-500/20"
                      : "bg-red-500/15 text-red-400 border border-red-500/20"
                  }`}
                >
                  {message.score.score}/10
                </div>
                <ScoreBar score={message.score.score} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ScoreBar({ score }: { score: number }) {
  const pct = (score / 10) * 100;
  const color =
    score >= 8
      ? "bg-green-500"
      : score >= 6
      ? "bg-yellow-500"
      : "bg-red-500";

  return (
    <div className="flex-1 h-1.5 bg-surface rounded-full overflow-hidden">
      <div
        className={`h-full ${color} rounded-full transition-all duration-700`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
