import type { AnswerScore, Question } from "@/types";

export function generateWelcomeMessage(position: string, questionCount: number): string {
  return `Welcome! I'm your Interview Coach, and I'm here to help you prepare for your **${position}** role.

We'll work through **${questionCount} interview questions** together. After each answer, I'll give you a detailed score with specific feedback on structure, impact, and areas to strengthen.

A few tips before we begin:
- Use the **STAR method**: Situation, Task, Action, Result
- **Quantify your impact** whenever possible (%, $, time saved)
- Be **specific** — vague answers score lower than concrete examples

Ready? Let's get started with the first question.`;
}

export function generateQuestionIntro(
  question: Question,
  index: number,
  total: number
): string {
  const intros = [
    `Question ${index + 1} of ${total}:`,
    `Next up — question ${index + 1} of ${total}:`,
    `Moving on — here's question ${index + 1} of ${total}:`,
    `Let's continue. Question ${index + 1} of ${total}:`,
    `Good. Question ${index + 1} of ${total}:`,
  ];
  const prefix = intros[index % intros.length];
  return `${prefix}\n\n**${question.text}**`;
}

export function generateFeedbackMessage(
  score: AnswerScore,
  nextQuestion: Question | null,
  nextIndex: number,
  total: number
): string {
  const emoji =
    score.score >= 8 ? "🌟" : score.score >= 6 ? "✅" : score.score >= 4 ? "⚡" : "💡";

  let msg = `${emoji} **Score: ${score.score}/10**\n\n`;

  msg += `**Strengths:**\n`;
  for (const s of score.strengths) msg += `• ${s}\n`;

  msg += `\n**Areas to improve:**\n`;
  for (const i of score.improvements) msg += `• ${i}\n`;

  msg += `\n**Stronger answer framework:**\n${score.suggestedAnswer}`;

  if (nextQuestion) {
    const intros = [
      `\n\n---\nGreat work. Let's keep going.\n\nQuestion ${nextIndex + 1} of ${total}:`,
      `\n\n---\nMoving forward.\n\nQuestion ${nextIndex + 1} of ${total}:`,
      `\n\n---\nNext question — ${nextIndex + 1} of ${total}:`,
    ];
    const prefix = intros[nextIndex % intros.length];
    msg += `${prefix}\n\n**${nextQuestion.text}**`;
  }

  return msg;
}

export function generateCompletionMessage(
  scores: AnswerScore[],
  position: string
): string {
  const avg = scores.reduce((s, a) => s + a.score, 0) / scores.length;
  const rounded = Math.round(avg * 10) / 10;

  const grade =
    rounded >= 8.5
      ? "Outstanding"
      : rounded >= 7
      ? "Strong"
      : rounded >= 5.5
      ? "Developing"
      : "Needs Work";

  const topTip =
    rounded < 6
      ? "Focus on learning the STAR method and always ending with a measurable result."
      : rounded < 7.5
      ? "Push yourself to quantify impact — specific numbers make your answers 3x more memorable."
      : "You're performing at a high level. Practice consistency and refining your delivery under pressure.";

  return `🎉 **Interview Complete!**

**Overall Performance: ${rounded}/10 — ${grade}**

You answered ${scores.length} questions for the **${position}** role.

**Summary:**
• Best score: ${Math.max(...scores.map((s) => s.score))}/10
• Lowest score: ${Math.min(...scores.map((s) => s.score))}/10
• Average: ${rounded}/10

**Top focus area:** ${topTip}

**What to do next:**
• Review the feedback on each answer above
• Practice your weakest answers using the suggested frameworks
• Record yourself answering and review your pacing and clarity
• Repeat this session until you consistently score 8+ across all questions

You've got this. Good luck! 💪`;
}

export function generateListeningConfirmation(transcript: string): string {
  const confirms = [
    `Got it — "${transcript.length > 80 ? transcript.slice(0, 80) + "..." : transcript}"`,
    `Recorded: "${transcript.length > 80 ? transcript.slice(0, 80) + "..." : transcript}"`,
  ];
  return confirms[Math.floor(Math.random() * confirms.length)];
}

export function generateThinkingMessage(): string {
  const phrases = [
    "Analyzing your response...",
    "Evaluating your answer...",
    "Reviewing your response...",
    "Processing your answer...",
  ];
  return phrases[Math.floor(Math.random() * phrases.length)];
}
