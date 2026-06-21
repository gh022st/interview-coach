import type { Question } from "@/types";

export const QUESTION_BANK: Question[] = [
  // INTRODUCTION (5)
  {
    id: "intro-1",
    category: "introduction",
    text: "Tell me about yourself and your professional background.",
    keywords: ["experience", "background", "skills", "career", "worked", "years", "role", "team"],
    followUp: "What drew you to this particular field?",
  },
  {
    id: "intro-2",
    category: "introduction",
    text: "Walk me through your resume — what have been your most impactful roles so far?",
    keywords: ["impact", "achieved", "led", "built", "improved", "results", "team", "project"],
    followUp: "Which of those experiences do you consider most relevant to this role?",
  },
  {
    id: "intro-3",
    category: "introduction",
    text: "How would your colleagues describe you in three words, and why?",
    keywords: ["reliable", "collaborative", "proactive", "organized", "creative", "analytical", "leader", "communicative"],
    followUp: "Can you give me an example that illustrates one of those qualities?",
  },
  {
    id: "intro-4",
    category: "introduction",
    text: "What does a typical productive workday look like for you?",
    keywords: ["prioritize", "focus", "tasks", "schedule", "organize", "meetings", "deep work", "communication"],
    followUp: "How do you handle days when everything goes off-plan?",
  },
  {
    id: "intro-5",
    category: "introduction",
    text: "What makes you unique compared to other candidates applying for this role?",
    keywords: ["unique", "differentiate", "skills", "experience", "combination", "value", "bring", "perspective"],
    followUp: "How have you demonstrated that uniqueness in past roles?",
  },

  // MOTIVATION (5)
  {
    id: "motiv-1",
    category: "motivation",
    text: "Why do you want to work at our company specifically?",
    keywords: ["mission", "culture", "values", "growth", "products", "industry", "reputation", "team", "impact"],
    followUp: "What have you done to learn more about us before this interview?",
  },
  {
    id: "motiv-2",
    category: "motivation",
    text: "Why are you leaving your current position?",
    keywords: ["growth", "opportunity", "challenge", "learning", "next step", "development", "career", "alignment"],
    followUp: "What would have made you stay?",
  },
  {
    id: "motiv-3",
    category: "motivation",
    text: "What excites you most about this particular role?",
    keywords: ["challenge", "opportunity", "impact", "skills", "learn", "grow", "contribute", "team", "mission"],
    followUp: "What aspects of the role do you anticipate being most challenging?",
  },
  {
    id: "motiv-4",
    category: "motivation",
    text: "Where do you see yourself in five years?",
    keywords: ["grow", "leadership", "expertise", "skills", "career", "contribute", "impact", "develop", "advance"],
    followUp: "How does this role fit into that five-year vision?",
  },
  {
    id: "motiv-5",
    category: "motivation",
    text: "What motivates you to perform at your best every day?",
    keywords: ["challenge", "impact", "team", "results", "learning", "recognition", "purpose", "achievement", "growth"],
    followUp: "Can you give me an example of a time that motivation drove exceptional results?",
  },

  // STRENGTHS (5)
  {
    id: "str-1",
    category: "strengths",
    text: "What are your top three professional strengths?",
    keywords: ["analytical", "communication", "leadership", "problem-solving", "technical", "creative", "organized", "detail", "strategic"],
    followUp: "Which of those strengths do you think will be most valuable in this role?",
  },
  {
    id: "str-2",
    category: "strengths",
    text: "Tell me about a time you used a key strength to solve a difficult problem.",
    keywords: ["situation", "task", "action", "result", "solved", "achieved", "improved", "led", "built"],
    followUp: "What would you do differently if you faced the same problem today?",
  },
  {
    id: "str-3",
    category: "strengths",
    text: "What do you consider your greatest professional achievement and why?",
    keywords: ["achieved", "delivered", "increased", "reduced", "grew", "led", "built", "launched", "percent", "million"],
    followUp: "How did that achievement change your approach to work going forward?",
  },
  {
    id: "str-4",
    category: "strengths",
    text: "What skill do you have that you think most people underestimate about you?",
    keywords: ["skill", "ability", "talent", "strength", "excel", "good at", "surprised", "underestimate"],
    followUp: "How have you leveraged that skill in your work?",
  },
  {
    id: "str-5",
    category: "strengths",
    text: "Describe a situation where you exceeded expectations significantly.",
    keywords: ["exceeded", "beyond", "extra", "delivered", "result", "impact", "recognized", "percent", "ahead", "early"],
    followUp: "What specifically did you do that made the difference?",
  },

  // WEAKNESSES (4)
  {
    id: "weak-1",
    category: "weaknesses",
    text: "What is your greatest professional weakness, and how are you addressing it?",
    keywords: ["working on", "improving", "learning", "aware", "feedback", "course", "practice", "better", "progress"],
    followUp: "How has your approach to this weakness changed over time?",
  },
  {
    id: "weak-2",
    category: "weaknesses",
    text: "Tell me about a time you failed and what you learned from it.",
    keywords: ["failed", "mistake", "wrong", "lesson", "learned", "improved", "changed", "applied", "next time"],
    followUp: "How did that experience change your approach to similar situations?",
  },
  {
    id: "weak-3",
    category: "weaknesses",
    text: "What kind of feedback have you received from managers that you found hardest to hear?",
    keywords: ["feedback", "criticism", "improvement", "response", "accepted", "changed", "growth", "difficult", "honest"],
    followUp: "How did you act on that feedback?",
  },
  {
    id: "weak-4",
    category: "weaknesses",
    text: "What type of work do you find least energizing, and how do you manage it?",
    keywords: ["manage", "approach", "strategy", "still", "complete", "professional", "systems", "delegate", "routine"],
    followUp: "Has your relationship with that type of work evolved over your career?",
  },

  // TEAMWORK (5)
  {
    id: "team-1",
    category: "teamwork",
    text: "Describe how you work within a team to accomplish shared goals.",
    keywords: ["collaborate", "communicate", "support", "share", "contribute", "listen", "align", "together", "role"],
    followUp: "How do you handle a team member who is not pulling their weight?",
  },
  {
    id: "team-2",
    category: "teamwork",
    text: "Tell me about a time when you had to collaborate with someone very different from you.",
    keywords: ["different", "perspective", "style", "adapted", "learned", "communication", "respect", "compromise", "outcome"],
    followUp: "What did you learn from working with that person?",
  },
  {
    id: "team-3",
    category: "teamwork",
    text: "How do you handle disagreements with teammates about how to approach a project?",
    keywords: ["discuss", "listen", "data", "perspective", "align", "compromise", "resolve", "decision", "outcome"],
    followUp: "Can you give me a specific example?",
  },
  {
    id: "team-4",
    category: "teamwork",
    text: "Tell me about a time you helped a struggling teammate succeed.",
    keywords: ["supported", "helped", "mentored", "coached", "shared", "time", "improved", "result", "outcome"],
    followUp: "What did that experience teach you about collaboration?",
  },
  {
    id: "team-5",
    category: "teamwork",
    text: "Describe your ideal team dynamic and what role you naturally play.",
    keywords: ["role", "contribute", "strengths", "collaborate", "communicate", "support", "lead", "creative", "organized"],
    followUp: "How do you adapt when the team dynamic doesn't match your ideal?",
  },

  // LEADERSHIP (5)
  {
    id: "lead-1",
    category: "leadership",
    text: "Tell me about a time you led a team or project under significant pressure.",
    keywords: ["led", "managed", "deadline", "pressure", "team", "delivered", "decision", "result", "outcome"],
    followUp: "What was your leadership style during that high-pressure moment?",
  },
  {
    id: "lead-2",
    category: "leadership",
    text: "How do you motivate people who report to you or look to you for direction?",
    keywords: ["motivate", "inspire", "communicate", "goals", "recognize", "support", "trust", "feedback", "development"],
    followUp: "Can you give an example of someone you motivated who was struggling?",
  },
  {
    id: "lead-3",
    category: "leadership",
    text: "Describe a time you had to make a difficult decision without complete information.",
    keywords: ["data", "risk", "decision", "informed", "criteria", "outcome", "learned", "analysis", "judgment"],
    followUp: "Looking back, would you make the same decision? Why or why not?",
  },
  {
    id: "lead-4",
    category: "leadership",
    text: "How do you handle underperforming team members?",
    keywords: ["feedback", "specific", "expectations", "support", "plan", "monitor", "improve", "outcome", "fair"],
    followUp: "Walk me through a specific situation where you had to do this.",
  },
  {
    id: "lead-5",
    category: "leadership",
    text: "Tell me about a time you influenced change without formal authority.",
    keywords: ["influence", "stakeholders", "buy-in", "data", "relationships", "communication", "outcome", "change", "achieved"],
    followUp: "What strategies were most effective in gaining that buy-in?",
  },

  // CONFLICT (4)
  {
    id: "conf-1",
    category: "conflict",
    text: "Tell me about a time you had a conflict with a manager and how you resolved it.",
    keywords: ["communicated", "perspective", "listened", "resolved", "outcome", "professional", "respect", "aligned", "feedback"],
    followUp: "What did you learn about managing upward from that experience?",
  },
  {
    id: "conf-2",
    category: "conflict",
    text: "Describe a situation where you had to deal with a difficult client or stakeholder.",
    keywords: ["listened", "empathy", "solution", "communicated", "resolved", "outcome", "professional", "calm", "needs"],
    followUp: "How did you maintain the relationship going forward?",
  },
  {
    id: "conf-3",
    category: "conflict",
    text: "How do you handle working with someone who is openly hostile or uncooperative?",
    keywords: ["approach", "direct", "calm", "empathy", "understand", "professional", "escalate", "resolve", "outcome"],
    followUp: "Can you walk me through a real situation where you dealt with this?",
  },
  {
    id: "conf-4",
    category: "conflict",
    text: "Tell me about a time competing priorities caused tension on your team and how you navigated it.",
    keywords: ["priority", "align", "communicate", "stakeholders", "tradeoffs", "decision", "outcome", "negotiated", "resolved"],
    followUp: "What process did you put in place to prevent that tension recurring?",
  },

  // PROBLEM SOLVING (5)
  {
    id: "prob-1",
    category: "problem-solving",
    text: "Walk me through how you approach a complex problem you have never encountered before.",
    keywords: ["research", "break down", "analyze", "hypothesis", "test", "data", "iterate", "solution", "learn"],
    followUp: "Can you give me a specific example of applying this approach?",
  },
  {
    id: "prob-2",
    category: "problem-solving",
    text: "Tell me about the most creative solution you have ever developed to a work problem.",
    keywords: ["creative", "innovative", "unconventional", "idea", "solution", "result", "impact", "thinking", "problem"],
    followUp: "How did others react to your unconventional approach?",
  },
  {
    id: "prob-3",
    category: "problem-solving",
    text: "Describe a time you identified a problem before anyone else noticed it.",
    keywords: ["noticed", "identified", "proactive", "prevented", "early", "risk", "outcome", "data", "observation"],
    followUp: "What habits or practices helped you spot it early?",
  },
  {
    id: "prob-4",
    category: "problem-solving",
    text: "Tell me about a time you had to solve a problem with very limited resources.",
    keywords: ["constraint", "creative", "prioritize", "efficient", "resourceful", "outcome", "budget", "time", "solution"],
    followUp: "What did that experience teach you about resourcefulness?",
  },
  {
    id: "prob-5",
    category: "problem-solving",
    text: "How do you decide when to solve a problem yourself versus when to escalate it?",
    keywords: ["criteria", "scope", "impact", "risk", "time", "expertise", "escalate", "decision", "judgment"],
    followUp: "Give me an example of a time you made the wrong call on this and how you recovered.",
  },

  // TECHNICAL / SKILLS (5)
  {
    id: "tech-1",
    category: "technical",
    text: "How do you stay current with developments in your field?",
    keywords: ["courses", "reading", "communities", "conferences", "practice", "network", "learn", "apply", "certifications"],
    followUp: "What was the most impactful thing you learned recently and how did you apply it?",
  },
  {
    id: "tech-2",
    category: "technical",
    text: "Tell me about a time you had to quickly learn a new tool or technology to complete a project.",
    keywords: ["learned", "quickly", "applied", "delivered", "result", "time", "skill", "project", "outcome"],
    followUp: "How do you approach learning something new under pressure?",
  },
  {
    id: "tech-3",
    category: "technical",
    text: "Describe a technically challenging project you worked on and your role in making it successful.",
    keywords: ["technical", "challenge", "solved", "built", "architected", "delivered", "outcome", "team", "impact"],
    followUp: "What would you do differently if you started that project today?",
  },
  {
    id: "tech-4",
    category: "technical",
    text: "How do you ensure quality and accuracy in your work, especially under tight deadlines?",
    keywords: ["process", "checklist", "review", "testing", "standard", "quality", "systematic", "prioritize", "outcome"],
    followUp: "Give me an example of catching a critical mistake before it became a problem.",
  },
  {
    id: "tech-5",
    category: "technical",
    text: "What tools, systems, or processes have you introduced that improved your team's productivity?",
    keywords: ["introduced", "improved", "process", "tool", "system", "efficiency", "time", "saved", "adopted", "result"],
    followUp: "How did you get your team to adopt the change?",
  },

  // CAREER GOALS (4)
  {
    id: "goal-1",
    category: "career-goals",
    text: "What kind of work environment do you thrive in?",
    keywords: ["environment", "culture", "collaborative", "autonomous", "fast-paced", "structured", "creative", "values", "fit"],
    followUp: "How does our company's environment align with what you just described?",
  },
  {
    id: "goal-2",
    category: "career-goals",
    text: "What skills are you most eager to develop in your next role?",
    keywords: ["develop", "learn", "grow", "skills", "leadership", "technical", "strategic", "improve", "career"],
    followUp: "How specifically does this role offer that development opportunity?",
  },
  {
    id: "goal-3",
    category: "career-goals",
    text: "If you could design your ideal job, what would it look like?",
    keywords: ["impact", "autonomy", "challenge", "team", "mission", "growth", "creativity", "purpose", "balance"],
    followUp: "How close does this role come to that ideal?",
  },
  {
    id: "goal-4",
    category: "career-goals",
    text: "What does professional success look like to you in three years?",
    keywords: ["success", "achieved", "impact", "growth", "leadership", "skills", "contribution", "recognition", "results"],
    followUp: "What's the single most important thing you need from this role to reach that success?",
  },

  // BEHAVIORAL (5)
  {
    id: "beh-1",
    category: "behavioral",
    text: "Tell me about a time you had to adapt quickly to a major unexpected change at work.",
    keywords: ["adapted", "flexible", "quickly", "adjusted", "pivot", "communicated", "outcome", "change", "resilient"],
    followUp: "How has your ability to handle change evolved over your career?",
  },
  {
    id: "beh-2",
    category: "behavioral",
    text: "Describe a situation where you had to manage multiple high-priority tasks simultaneously.",
    keywords: ["prioritized", "organized", "managed", "delivered", "systems", "communicated", "outcome", "time", "deadline"],
    followUp: "What tools or methods do you use to stay on top of competing demands?",
  },
  {
    id: "beh-3",
    category: "behavioral",
    text: "Tell me about a time you went above and beyond what was expected of you.",
    keywords: ["initiative", "extra", "proactive", "impact", "recognized", "delivered", "outcome", "beyond", "value"],
    followUp: "What drove you to go above and beyond in that situation?",
  },
  {
    id: "beh-4",
    category: "behavioral",
    text: "Describe a time you had to persuade others to change their minds or approach.",
    keywords: ["data", "evidence", "perspective", "communicated", "listened", "persuaded", "outcome", "buy-in", "relationship"],
    followUp: "What techniques were most effective in persuading them?",
  },
  {
    id: "beh-5",
    category: "behavioral",
    text: "Tell me about a project that didn't go as planned, and how you handled the setback.",
    keywords: ["setback", "adjusted", "learned", "communicated", "recovered", "outcome", "pivot", "transparent", "resilient"],
    followUp: "What process improvements did you put in place afterward?",
  },

  // SITUATIONAL (4)
  {
    id: "sit-1",
    category: "situational",
    text: "If you discovered a colleague was violating company policy, what would you do?",
    keywords: ["policy", "ethics", "direct", "report", "manager", "HR", "integrity", "professional", "approach"],
    followUp: "How would your approach change if the colleague was your direct manager?",
  },
  {
    id: "sit-2",
    category: "situational",
    text: "If your manager gave you unclear instructions on an important project, how would you proceed?",
    keywords: ["clarify", "ask", "questions", "confirm", "alignment", "communicate", "document", "proactive", "approach"],
    followUp: "How do you balance asking for clarification versus taking initiative?",
  },
  {
    id: "sit-3",
    category: "situational",
    text: "Imagine you disagree strongly with a strategic decision made by leadership. What do you do?",
    keywords: ["feedback", "channel", "data", "perspective", "professional", "accept", "commit", "voice", "respectfully"],
    followUp: "Have you been in a situation like this? How did it resolve?",
  },
  {
    id: "sit-4",
    category: "situational",
    text: "If you were assigned a project outside your area of expertise with a tight deadline, how would you handle it?",
    keywords: ["research", "ask", "network", "learn", "plan", "prioritize", "communicate", "deliver", "proactive"],
    followUp: "What resources would you prioritize accessing first?",
  },
];

export function selectQuestionsForInterview(
  position: string,
  jobDescription: string,
  count: number = 8
): Question[] {
  const positionLower = position.toLowerCase();
  const jdLower = jobDescription.toLowerCase();

  const isLeadershipRole =
    positionLower.includes("manager") ||
    positionLower.includes("lead") ||
    positionLower.includes("director") ||
    positionLower.includes("head") ||
    jdLower.includes("manage a team") ||
    jdLower.includes("people manager");

  const isTechnicalRole =
    positionLower.includes("engineer") ||
    positionLower.includes("developer") ||
    positionLower.includes("analyst") ||
    positionLower.includes("data") ||
    positionLower.includes("scientist") ||
    jdLower.includes("technical");

  const categoryWeights: Record<string, number> = {
    introduction: 3,
    motivation: 2,
    strengths: 2,
    weaknesses: 1,
    teamwork: isLeadershipRole ? 1 : 2,
    leadership: isLeadershipRole ? 3 : 1,
    conflict: 1,
    "problem-solving": isTechnicalRole ? 3 : 1,
    technical: isTechnicalRole ? 3 : 1,
    "career-goals": 2,
    behavioral: 2,
    situational: 1,
  };

  const weighted: Question[] = [];
  for (const q of QUESTION_BANK) {
    const weight = categoryWeights[q.category] ?? 1;
    for (let i = 0; i < weight; i++) weighted.push(q);
  }

  const shuffled = weighted.sort(() => Math.random() - 0.5);
  const seen = new Set<string>();
  const selected: Question[] = [];

  for (const q of shuffled) {
    if (!seen.has(q.id)) {
      seen.add(q.id);
      selected.push(q);
      if (selected.length >= count) break;
    }
  }

  // Always start with intro
  const introQ = QUESTION_BANK.filter((q) => q.category === "introduction")[0];
  if (!seen.has(introQ.id)) {
    selected.unshift(introQ);
    if (selected.length > count) selected.pop();
  } else {
    const idx = selected.findIndex((q) => q.id === introQ.id);
    if (idx > 0) {
      selected.splice(idx, 1);
      selected.unshift(introQ);
    }
  }

  return selected;
}
