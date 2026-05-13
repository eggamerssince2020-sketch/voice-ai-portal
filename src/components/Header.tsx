"use client";

import {
  Activity,
  Radio,
  Settings,
  Bell,
  ChevronDown,
  Zap,
} from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center justify-between border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md px-6 py-3 z-50">
      {/* ── Left: Brand ──────────────────────────── */}
      <div className="flex items-center gap-3">
        <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.35)]">
          <Zap className="h-5 w-5 text-white" />
          <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-zinc-950" />
        </div>
        <div>
          <h1 className="text-sm font-semibold tracking-tight text-white leading-none">
            Voice AI Portal
          </h1>
          <p className="text-[11px] text-zinc-500 leading-none mt-0.5">
            Visual Debugger
          </p>
        </div>
      </div>

      {/* ── Center: Status ───────────────────────── */}
      <div className="hidden md:flex items-center gap-6 text-xs text-zinc-400">
        <span className="flex items-center gap-1.5">
          <Radio className="h-3.5 w-3.5 text-emerald-400 animate-pulse" />
          Live Monitoring
        </span>
        <span className="flex items-center gap-1.5">
          <Activity className="h-3.5 w-3.5 text-blue-400" />
          Call #4782 — Trace Active
        </span>
      </div>

      {/* ── Right: Controls ──────────────────────── */}
      <div className="flex items-center gap-3">
        <button
          className="relative rounded-lg border border-zinc-800 bg-zinc-900/60 p-2 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-red-500" />
        </button>
        <button
          className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-2 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
          aria-label="Settings"
        >
          <Settings className="h-4 w-4" />
        </button>
        <div className="ml-1 flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/60 py-1.5 px-3 cursor-pointer transition hover:bg-zinc-800">
          <div className="h-6 w-6 rounded-full bg-gradient-to-br from-blue-500 to-violet-600" />
          <span className="text-xs font-medium text-zinc-300 hidden lg:inline">
            Operator
          </span>
          <ChevronDown className="h-3 w-3 text-zinc-500" />
        </div>
      </div>
    </header>
  );
}
