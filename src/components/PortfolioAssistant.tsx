"use client";

import React, { useState } from "react";
import { MessageSquare, X, Send, Sparkles } from "lucide-react";

interface ChatMessage {
  role: "assistant" | "user";
  text: string;
}

const SUGGESTED_QUESTIONS = [
  "Wat is Zeno's tech stack?",
  "Wat heeft hij bij PixelPerfect gedaan?",
  "Hoe kan ik contact opnemen?",
];

function getAnswer(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("stack") || q.includes("techniek") || q.includes("tool") || q.includes("taal")) {
    return "Zeno werkt met Next.js, React + Vite, TypeScript, Tailwind CSS, HTML/SCSS/JavaScript, Prisma, Supabase, Firebase, PostgreSQL, C#, Umbraco, Figma, n8n, Docker en AI-modellen zoals Gemini en Claude.";
  }
  if (q.includes("pixelperfect") || q.includes("ervaring") || q.includes("werk")) {
    return "Bij PixelPerfect (2020–2022 traineeship, mrt. 2022–heden front-endontwikkelaar) leerde Zeno vanaf scratch front-end code bouwen met HTML, SCSS, JavaScript, C#, Umbraco en Figma. Sinds 2024 bouwt hij daarnaast zelfstandig fullstack webapplicaties en AI-automatiseringen.";
  }
  if (q.includes("contact") || q.includes("mail") || q.includes("telefoon") || q.includes("bel") || q.includes("beschikbaar")) {
    return "Zeno is gevestigd in Den Haag. Je kunt hem bereiken via z.g.s.hirschfeld@outlook.com, telefonisch op 06 - 27 871 206 of via de Contact-pagina.";
  }
  if (q.includes("opleiding") || q.includes("school") || q.includes("studie") || q.includes("vwo") || q.includes("hbo")) {
    return "Zeno deed VWO (2002–2009), HBO ICT aan De Haagse Hogeschool (2016–2018) en het Traineeship Front-end Development bij PixelPerfect (2020–2022).";
  }
  return "Zeno Hirschfeld is Front-endontwikkelaar & UI/UX Designer uit Den Haag, gespecialiseerd in schaalbare interfaces en snelle full-stack MVP's met AI. Vraag gerust naar zijn tech stack, PixelPerfect-ervaring, opleidingen of contactgegevens!";
}

export default function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Hoi! Stel me gerust een vraag over Zeno's ervaring, tech stack of beschikbaarheid.",
    },
  ]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = getAnswer(trimmed);
    setMessages((prev) => [
      ...prev,
      { role: "user", text: trimmed },
      { role: "assistant", text: reply },
    ]);
    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 print:hidden">
      {open ? (
        <div className="w-[320px] sm:w-[360px] rounded-2xl bg-white dark:bg-[#11161d] border border-[#D3DCE1] dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col">
          <div className="px-4 py-3 bg-[#287094] dark:bg-[#16384a] text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-300" />
              <span className="text-sm font-bold">Vraag iets over Zeno</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1 rounded-md hover:bg-white/15 transition-colors"
              aria-label="Sluit assistent"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3.5 space-y-2.5 max-h-64 overflow-y-auto text-xs sm:text-sm">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`p-2.5 rounded-xl leading-relaxed ${
                  msg.role === "user"
                    ? "bg-[#287094] text-white ml-8"
                    : "bg-[#f6f6f6] dark:bg-slate-800 text-[#3D3D3D] dark:text-slate-200 mr-6"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          <div className="px-3 pb-2 flex flex-wrap gap-1.5">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendMessage(q)}
                className="text-[11px] px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-[#287094]/10 dark:hover:bg-cyan-500/15 text-slate-600 dark:text-slate-300 transition-colors"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 p-2.5 border-t border-[#D3DCE1] dark:border-slate-800"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Typ een vraag..."
              className="flex-1 bg-transparent text-xs sm:text-sm text-[#3D3D3D] dark:text-slate-100 placeholder:text-slate-400 focus:outline-none px-1.5"
            />
            <button
              type="submit"
              className="p-2 rounded-xl bg-[#287094] hover:bg-[#23617F] dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950 transition-colors"
              aria-label="Verstuur vraag"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#287094] hover:bg-[#23617F] dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950 text-xs sm:text-sm font-bold shadow-lg transition-all active:scale-95"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Vraag iets over Zeno</span>
        </button>
      )}
    </div>
  );
}
