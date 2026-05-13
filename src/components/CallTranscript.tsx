"use client";

import {
  Bot,
  User,
  PhoneOff,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Phone,
  TrendingDown,
} from "lucide-react";

interface Message {
  id: number;
  role: "agent" | "customer";
  text: string;
  timestamp: string;
  sentiment?: "positive" | "neutral" | "negative";
}

const messages: Message[] = [
  {
    id: 1,
    role: "agent",
    text: "Hi, this is Maya from RevScale AI. I'm reaching out because I noticed your sales team has been scaling — we help companies like yours automate outbound calls with voice AI. Do you have a quick minute?",
    timestamp: "00:03",
    sentiment: "positive",
  },
  {
    id: 2,
    role: "customer",
    text: "Yeah, sure. We've actually been looking into AI calling solutions. What's the pitch?",
    timestamp: "00:12",
    sentiment: "positive",
  },
  {
    id: 3,
    role: "agent",
    text: "Awesome! So essentially, our platform replaces your SDR cold-call workflow. We handle lead qualification, appointment booking, and CRM updates — entirely on autopilot. Most of our clients see a 3x increase in booked meetings within 30 days.",
    timestamp: "00:28",
    sentiment: "positive",
  },
  {
    id: 4,
    role: "customer",
    text: "That does sound interesting. What does pricing look like for a team of around 12 reps?",
    timestamp: "00:41",
    sentiment: "neutral",
  },
  {
    id: 5,
    role: "agent",
    text: "Great question! For a team your size, you'd be looking at our Growth plan — that's $2,400 per month, which covers unlimited AI calls, real-time analytics, and CRM integrations.",
    timestamp: "00:55",
    sentiment: "neutral",
  },
  {
    id: 6,
    role: "customer",
    text: "Twenty-four hundred a month?! We're barely spending $500 on outbound tools right now. That's way out of our budget — I'm going to have to pass. Thanks anyway.",
    timestamp: "01:08",
    sentiment: "negative",
  },
];

function SentimentDot({ sentiment }: { sentiment?: string }) {
  if (sentiment === "positive")
    return <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />;
  if (sentiment === "negative")
    return <span className="h-1.5 w-1.5 rounded-full bg-red-400" />;
  return <span className="h-1.5 w-1.5 rounded-full bg-zinc-500" />;
}

export default function CallTranscript() {
  return (
    <div className="flex h-full flex-col rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-hidden animate-fade-up">
      {/* ── Card Header ──────────────────────────── */}
      <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-600/15 text-blue-400">
            <Phone className="h-3.5 w-3.5" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white leading-none">
              Call Transcript
            </h2>
            <p className="text-[11px] text-zinc-500 mt-0.5">
              Call #4782 · Duration 01:08
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 rounded-full bg-red-500/10 px-2.5 py-1 text-[10px] font-medium text-red-400 border border-red-500/20">
            <PhoneOff className="h-3 w-3" />
            Dropped
          </span>
        </div>
      </div>

      {/* ── Call Metadata Bar ────────────────────── */}
      <div className="flex items-center gap-4 border-b border-zinc-800/60 px-5 py-2.5 text-[11px] text-zinc-500">
        <span className="flex items-center gap-1">
          <Clock className="h-3 w-3" /> Today 2:34 PM
        </span>
        <span className="flex items-center gap-1">
          <TrendingDown className="h-3 w-3 text-red-400" /> Sentiment dropped at
          pricing
        </span>
      </div>

      {/* ── Messages ─────────────────────────────── */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map((msg, idx) => (
          <div
            key={msg.id}
            className={`flex gap-3 animate-fade-up opacity-0`}
            style={{ animationDelay: `${(idx + 1) * 120}ms`, animationFillMode: "forwards" }}
          >
            {/* Avatar */}
            <div
              className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                msg.role === "agent"
                  ? "bg-blue-600/20 text-blue-400"
                  : "bg-zinc-800 text-zinc-400"
              }`}
            >
              {msg.role === "agent" ? (
                <Bot className="h-3.5 w-3.5" />
              ) : (
                <User className="h-3.5 w-3.5" />
              )}
            </div>

            {/* Bubble */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className={`text-xs font-medium ${
                    msg.role === "agent" ? "text-blue-400" : "text-zinc-300"
                  }`}
                >
                  {msg.role === "agent" ? "Maya — AI Agent" : "Customer"}
                </span>
                <SentimentDot sentiment={msg.sentiment} />
                <span className="text-[10px] text-zinc-600 font-mono">
                  {msg.timestamp}
                </span>
              </div>
              <div
                className={`rounded-lg px-3.5 py-2.5 text-[13px] leading-relaxed ${
                  msg.role === "agent"
                    ? "bg-zinc-800/60 text-zinc-300 border border-zinc-700/40"
                    : "bg-zinc-800/30 text-zinc-400 border border-zinc-800/60"
                } ${
                  msg.sentiment === "negative"
                    ? "!border-red-500/30 !bg-red-500/5"
                    : ""
                }`}
              >
                {msg.text}
              </div>
            </div>
          </div>
        ))}

        {/* ── Drop-off Indicator ─────────────────── */}
        <div className="flex items-center gap-2 py-2 animate-fade-up opacity-0" style={{ animationDelay: "850ms", animationFillMode: "forwards" }}>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-red-500/40 to-transparent" />
          <span className="flex items-center gap-1.5 text-[11px] font-medium text-red-400">
            <AlertTriangle className="h-3 w-3" />
            Call ended — customer disconnected
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-red-500/40 to-transparent" />
        </div>
      </div>

      {/* ── Card Footer ──────────────────────────── */}
      <div className="border-t border-zinc-800 px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4 text-[11px] text-zinc-500">
          <span className="flex items-center gap-1">
            <CheckCircle2 className="h-3 w-3 text-emerald-500" /> Greeting OK
          </span>
          <span className="flex items-center gap-1">
            <CheckCircle2 className="h-3 w-3 text-emerald-500" /> Qualified
          </span>
          <span className="flex items-center gap-1">
            <AlertTriangle className="h-3 w-3 text-red-400" /> Pricing failed
          </span>
        </div>
        <button className="rounded-md bg-blue-600 px-3 py-1.5 text-[11px] font-medium text-white transition hover:bg-blue-500 shadow-[0_0_12px_rgba(37,99,235,0.25)]">
          Replay Call
        </button>
      </div>
    </div>
  );
}
