"use client";

import { useState } from "react";

interface SetupScreenProps {
  onStart: (position: string, jobDescription: string) => void;
}

const EXAMPLE_POSITIONS = [
  "Product Manager",
  "Software Engineer",
  "Marketing Manager",
  "Data Analyst",
  "UX Designer",
  "Sales Executive",
  "Operations Manager",
];

export default function SetupScreen({ onStart }: SetupScreenProps) {
  const [position, setPosition] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [error, setError] = useState("");

  const handleStart = () => {
    if (!position.trim()) {
      setError("Please enter the position you're applying for.");
      return;
    }
    setError("");
    onStart(position.trim(), jobDescription.trim());
  };

  const selectPosition = (pos: string) => {
    setPosition(pos);
    setError("");
  };

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm mb-4">
            <span className="w-2 h-2 rounded-full bg-indigo-400 inline-block" />
            AI Interview Coach
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-3">
            Ace Your Next{" "}
            <span className="text-indigo-400">Interview</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-md mx-auto">
            Practice with AI-powered simulations. Get real-time scoring, STAR method feedback, and voice coaching.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 md:p-8 shadow-2xl">
          {/* Position input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Position you&apos;re applying for <span className="text-indigo-400">*</span>
            </label>
            <input
              type="text"
              value={position}
              onChange={(e) => {
                setPosition(e.target.value);
                setError("");
              }}
              onKeyDown={(e) => e.key === "Enter" && handleStart()}
              placeholder="e.g. Product Manager, Software Engineer…"
              className={`w-full bg-gray-950 border rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:ring-2 transition-all ${
                error
                  ? "border-red-500 focus:ring-red-500/20"
                  : "border-gray-700 focus:ring-indigo-500/30 focus:border-indigo-500/50"
              }`}
            />
            {error && (
              <p className="text-red-400 text-sm mt-1.5">{error}</p>
            )}

            {/* Quick-fill chips */}
            <div className="flex flex-wrap gap-2 mt-3">
              {EXAMPLE_POSITIONS.map((pos) => (
                <button
                  key={pos}
                  type="button"
                  onClick={() => selectPosition(pos)}
                  className="text-xs px-3 py-1.5 rounded-full border border-gray-700 text-gray-400 hover:border-indigo-500 hover:text-indigo-400 transition-colors cursor-pointer"
                >
                  {pos}
                </button>
              ))}
            </div>
          </div>

          {/* Job description */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Job description{" "}
              <span className="text-gray-500 font-normal">(optional — tailors questions)</span>
            </label>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description here…"
              rows={5}
              className="w-full bg-gray-950 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50 transition-all resize-none"
            />
          </div>

          {/* CTA */}
          <button
            type="button"
            onClick={handleStart}
            className="w-full py-4 px-6 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-colors text-lg cursor-pointer"
          >
            Start Interview →
          </button>
        </div>

        {/* Feature tags */}
        <div className="flex flex-wrap justify-center gap-4 mt-8 text-gray-500 text-sm">
          {["🎙 Voice input & output", "📊 Real-time scoring", "⭐ STAR coaching", "🔒 No API — fully private"].map((f) => (
            <span key={f}>{f}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
