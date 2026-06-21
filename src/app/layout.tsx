import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Interview Coach — AI-Powered Interview Practice",
  description:
    "Practice interviews with AI-powered voice coaching. Get real-time scoring, STAR method feedback, and personalized improvement tips — all in your browser.",
  keywords: ["interview preparation", "interview coach", "AI interview", "job interview practice"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta name="theme-color" content="#0f1117" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎙</text></svg>" />
      </head>
      <body className="min-h-screen bg-surface">{children}</body>
    </html>
  );
}
