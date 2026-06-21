# 🎙 Interview Coach

AI-powered interview practice that runs entirely in the browser — no backend, no external APIs, no cost.

## Features

- **Voice input** via Web Speech Recognition API (Chrome/Edge)
- **Voice output** via Web Speech Synthesis API
- **50+ interview questions** across 12 categories
- **Local scoring engine** — evaluates length, STAR structure, action verbs, metrics
- **ChatGPT-like interface** with dark mode, auto-scroll, typing indicator
- **Real-time feedback** — score/10, strengths, improvements, suggested answer
- **Adaptive question selection** based on role type (leadership vs. technical)

## Tech Stack

- Next.js 15 (static export)
- TypeScript
- React 19
- Tailwind CSS 3

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel (free)

```bash
npm install -g vercel
vercel
```

Or connect your GitHub repo to Vercel — it will auto-detect Next.js and deploy.

## Voice Support

- **Speech Recognition**: Chrome, Edge (not supported in Safari/Firefox)
- **Speech Synthesis**: All modern browsers
- If voice input is unavailable, the mic button is hidden and text input works fully.

## Scoring Engine

Answers are evaluated on 5 dimensions:

| Dimension | Max Points |
|---|---|
| Answer length (30–150+ words) | 2 |
| STAR method structure | 3 |
| Action verb usage | 2 |
| Quantifiable metrics | 2 |
| Keyword relevance | 1 |

**Total: 10 points**

## Project Structure

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── SetupScreen.tsx
│   ├── ChatScreen.tsx
│   ├── MessageBubble.tsx
│   ├── TypingIndicator.tsx
│   ├── ChatInput.tsx
│   ├── VoiceControls.tsx
│   └── ProgressBar.tsx
├── hooks/
│   ├── useInterview.ts
│   └── useSpeech.ts
├── lib/
│   ├── questions.ts   (50+ questions, adaptive selection)
│   ├── scorer.ts      (local scoring engine)
│   └── responses.ts   (template response generator)
└── types/
    └── index.ts
```
