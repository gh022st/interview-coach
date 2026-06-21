import type { AnswerScore, Question } from "@/types";

// ── Detectors ──────────────────────────────────────────────────────────────

export function detectLength(text: string): "short" | "medium" | "long" {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  if (words < 30) return "short";
  if (words < 100) return "medium";
  return "long";
}

export function detectSTAR(text: string): {
  hasSituation: boolean;
  hasTask: boolean;
  hasAction: boolean;
  hasResult: boolean;
  score: number;
} {
  const lower = text.toLowerCase();

  const situationPatterns = [
    /\b(when|while|during|at the time|in my (previous|last|former)|we were|the company was|the project was|i was working)\b/,
    /\b(situation|context|background|scenario)\b/,
  ];
  const taskPatterns = [
    /\b(my (role|responsibility|job|task|goal) was|i was (responsible|tasked|assigned)|i needed to|i had to|the challenge was|the goal was)\b/,
    /\b(task|objective|goal|target|challenge)\b/,
  ];
  const actionPatterns = [
    /\b(i (decided|chose|implemented|created|built|developed|led|initiated|established|designed|proposed|introduced|launched|reorganized|restructured|negotiated|collaborated|communicated|analyzed|identified|presented|coordinated|managed|delivered|executed))\b/,
    /\b(so i|therefore i|to address this|to solve this|my approach was|what i did was|i then|i first|i started by)\b/,
  ];
  const resultPatterns = [
    /\b(as a result|the result was|which resulted in|this led to|we (achieved|delivered|improved|reduced|increased|saved|grew)|the outcome was|ultimately|in the end|we succeeded|i succeeded)\b/,
    /\b(\d+\s*%|\$\s*\d+|\d+\s*(percent|million|thousand|hours|days|weeks))\b/,
  ];

  const hasSituation = situationPatterns.some((p) => p.test(lower));
  const hasTask = taskPatterns.some((p) => p.test(lower));
  const hasAction = actionPatterns.some((p) => p.test(lower));
  const hasResult = resultPatterns.some((p) => p.test(lower));

  const score =
    (hasSituation ? 1 : 0) +
    (hasTask ? 1 : 0) +
    (hasAction ? 1 : 0) +
    (hasResult ? 1 : 0);

  return { hasSituation, hasTask, hasAction, hasResult, score };
}

export function detectActionVerbs(text: string): string[] {
  const verbs = [
    "achieved", "accomplished", "analyzed", "built", "championed", "coached",
    "collaborated", "communicated", "created", "delivered", "designed",
    "developed", "directed", "drove", "established", "exceeded", "executed",
    "generated", "grew", "identified", "implemented", "improved", "increased",
    "initiated", "introduced", "launched", "led", "managed", "mentored",
    "negotiated", "optimized", "organized", "oversaw", "partnered", "planned",
    "presented", "prioritized", "produced", "reduced", "resolved", "restructured",
    "saved", "scaled", "solved", "spearheaded", "streamlined", "trained",
    "transformed", "united",
  ];
  const lower = text.toLowerCase();
  return verbs.filter((v) => new RegExp(`\\b${v}\\b`).test(lower));
}

export function detectMetrics(text: string): string[] {
  const patterns = [
    /\d+\s*%/g,
    /\$\s*\d[\d,.]*/g,
    /\d+\s*(million|thousand|k\b)/gi,
    /\d+\s*(hours?|days?|weeks?|months?)\s*(saved|reduced|faster)/gi,
    /\d+\s*(people|users|customers|clients|team members|employees)/gi,
    /increased\s+by\s+\d+/gi,
    /reduced\s+by\s+\d+/gi,
    /from\s+\d+\s+to\s+\d+/gi,
    /\d+x\s+(faster|better|more|growth)/gi,
  ];
  const found: string[] = [];
  for (const p of patterns) {
    const matches = text.match(p);
    if (matches) found.push(...matches);
  }
  return [...new Set(found)];
}

export function detectKeywords(text: string, keywords: string[]): string[] {
  const lower = text.toLowerCase();
  return keywords.filter((kw) =>
    lower.includes(kw.toLowerCase())
  );
}

// ── Scoring ─────────────────────────────────────────────────────────────────

export function scoreAnswer(answer: string, question: Question): AnswerScore {
  const words = answer.trim().split(/\s+/).filter(Boolean).length;
  const length = detectLength(answer);
  const star = detectSTAR(answer);
  const actionVerbs = detectActionVerbs(answer);
  const metrics = detectMetrics(answer);
  const matchedKeywords = detectKeywords(answer, question.keywords);

  let score = 0;
  const strengths: string[] = [];
  const improvements: string[] = [];

  // Length scoring (0–2)
  if (length === "short") {
    score += 0;
    improvements.push(
      `Your answer is too brief (${words} words). Aim for at least 80–150 words to give a complete, compelling response.`
    );
  } else if (length === "medium") {
    score += 1.5;
    strengths.push("Good answer length — concise yet substantive.");
  } else {
    score += 2;
    strengths.push("Thorough response that demonstrates depth of thinking.");
  }

  // STAR structure (0–3)
  if (star.score >= 3) {
    score += 3;
    strengths.push("Excellent STAR structure — you clearly set the context, your role, what you did, and the outcome.");
  } else if (star.score === 2) {
    score += 1.5;
    if (!star.hasSituation) improvements.push("Start by setting the scene — briefly describe when and where this happened.");
    if (!star.hasTask) improvements.push("Clarify what your specific role or responsibility was in the situation.");
    if (!star.hasAction) improvements.push("Be more explicit about the specific actions you personally took.");
    if (!star.hasResult) improvements.push("Always end with a clear outcome — what happened as a direct result of your actions?");
  } else if (star.score === 1) {
    score += 0.5;
    improvements.push(
      "Use the STAR method: describe the Situation, your Task, the Actions you took, and the Result achieved."
    );
  } else {
    improvements.push(
      "Structure your answer using STAR: Situation → Task → Action → Result. This makes your response far more persuasive."
    );
  }

  // Action verbs (0–2)
  if (actionVerbs.length >= 3) {
    score += 2;
    strengths.push(`Strong use of action verbs (e.g., "${actionVerbs.slice(0, 3).join('", "')}")`);
  } else if (actionVerbs.length >= 1) {
    score += 1;
    strengths.push(`Good use of action verbs like "${actionVerbs[0]}".`);
    improvements.push("Use more strong action verbs (led, built, achieved, delivered, increased) to show ownership.");
  } else {
    improvements.push(
      "Use action verbs to show ownership: \"I led...\", \"I built...\", \"I delivered...\", \"I achieved...\""
    );
  }

  // Metrics / numbers (0–2)
  if (metrics.length >= 2) {
    score += 2;
    strengths.push(`Great use of quantifiable results (e.g., "${metrics[0]}")`);
  } else if (metrics.length === 1) {
    score += 1;
    strengths.push(`Good — you included a metric (${metrics[0]}).`);
    improvements.push(
      "Add more specific numbers: percentages, dollar amounts, team sizes, time savings. Metrics make your answer memorable."
    );
  } else {
    improvements.push(
      "Quantify your impact. Instead of 'improved performance,' say 'improved performance by 30% in 3 months.'"
    );
  }

  // Keyword match (0–1)
  if (matchedKeywords.length >= 3) {
    score += 1;
    strengths.push("Your answer addresses the key competencies this question is designed to probe.");
  } else if (matchedKeywords.length === 0) {
    improvements.push(
      "Make sure your answer directly addresses what the question is asking — you may be drifting off-topic."
    );
  }

  const finalScore = Math.min(10, Math.round(score * 10) / 10);

  const suggestedAnswer = generateSuggestedAnswer(question, star, metrics, actionVerbs);

  return {
    score: finalScore,
    strengths: strengths.length > 0 ? strengths : ["You gave a response — keep building on this foundation."],
    improvements:
      improvements.length > 0
        ? improvements
        : ["Great answer! Focus on consistently replicating this quality across all questions."],
    suggestedAnswer,
  };
}

// ── Suggested answer generator ──────────────────────────────────────────────

function generateSuggestedAnswer(
  question: Question,
  star: ReturnType<typeof detectSTAR>,
  metrics: string[],
  actionVerbs: string[]
): string {
  const templates: Record<string, string> = {
    introduction: `"I'm a [your title] with [X] years of experience in [your field]. In my most recent role at [Company], I [key achievement with metric]. Before that, I [previous relevant experience]. I'm particularly strong at [top strength], and colleagues often describe me as [positive trait]. I'm excited about this opportunity because [specific reason tied to the role/company]."`,

    motivation: `"I've been following [Company] for [time period], and what genuinely excites me is [specific aspect — mission, product, culture]. In my research, I found that [specific fact about the company]. That aligns directly with my background in [relevant area] and my goal to [career goal]. I also see a clear opportunity to contribute [specific value you'd bring] from day one."`,

    strengths: `"My greatest strength is [strength]. For example, at [Company], I was facing [situation]. I [specific action with detail], which resulted in [metric outcome]. I've since applied this strength to [another context], where it led to [result]. I believe this strength will be directly valuable in this role because [specific connection]."`,

    weaknesses: `"One area I've been actively working on is [honest weakness]. I recognized this when [specific moment]. Since then, I've [concrete actions taken: course/system/mentor]. In my last project, I applied these improvements and [specific positive outcome]. I still monitor this area, but I've made measurable progress."`,

    teamwork: `"In my last role, our team faced [specific challenge]. My role was [your specific responsibility]. I [actions you took: facilitated, proposed, coordinated]. When we ran into [obstacle], I [how you handled it]. As a result, [team outcome with metric if possible]. What I learned was [insight about collaboration]."`,

    leadership: `"At [Company], I led a team of [size] through [challenge]. My approach was to first [action 1], then [action 2]. When we hit [obstacle], I decided to [decision with rationale]. I communicated this to the team by [how]. The result was [measurable outcome]. That experience taught me [leadership insight]."`,

    conflict: `"There was a situation where [briefly describe conflict]. I first tried to understand their perspective by [listening/asking questions]. Then I [action: scheduled a 1:1, presented data, found common ground]. What we agreed on was [resolution]. The outcome was [positive result]. Going forward, I [preventive measure]."`,

    "problem-solving": `"When I encountered [problem], I started by [first step: gathering data, mapping the problem, consulting stakeholders]. I identified that the root cause was [root cause]. I then [solution approach], testing it first by [testing method]. This reduced/improved [metric] by [amount]. I documented the process so the team could [knowledge transfer outcome]."`,

    technical: `"To stay current, I [specific habits: follow X newsletters, take courses on Y, attend Z community]. Recently, I applied [new skill/tool] to [specific project], which [result]. I also believe in sharing knowledge — I've [mentored, created documentation, led workshops] to help my team [outcome]. I'm now focusing on developing [next skill area]."`,

    "career-goals": `"In five years, I see myself as [specific role/level] with deep expertise in [area]. To get there, I need to [key development milestone]. This role specifically offers [concrete reason: scale, domain exposure, leadership opportunity], which is exactly what I need at this stage. I'm also eager to [specific contribution you want to make to the company]."`,

    behavioral: `"When [situation occurred], I had to act quickly. I [action 1] and [action 2], while communicating [to whom] about [what]. The key decision I made was [decision], because [rationale]. As a result, [outcome with metric]. Looking back, I would [one thing you'd do differently], which is why I now [preventive behavior]."`,

    situational: `"In that scenario, my first step would be to [action 1: clarify, gather facts, consult]. Then I would [action 2] before [action 3]. The most important principle for me here is [value: integrity/communication/collaboration]. I'd communicate with [relevant parties] about [what]. Ultimately, I believe [how you'd resolve it] leads to the best outcome for [team/company/customer]."`,
  };

  return templates[question.category] ?? templates["behavioral"];
}
