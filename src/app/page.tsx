"use client";

import { useCallback } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  type Node,
  type Edge,
  type NodeProps,
  Handle,
  Position,
  BackgroundVariant,
} from "@xyflow/react";
import {
  Activity,
  Radio,
  Settings,
  Bell,
  ChevronDown,
  Zap,
  Bot,
  User,
  PhoneOff,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Phone,
  TrendingDown,
  XCircle,
  CircleDashed,
  MessageSquare,
  UserCheck,
  DollarSign,
  ArrowRightLeft,
  Sparkles,
} from "lucide-react";

/* ════════════════════════════════════════════════════════
   TYPES
   ════════════════════════════════════════════════════════ */

interface Message {
  id: number;
  role: "agent" | "customer";
  text: string;
  timestamp: string;
  sentiment?: "positive" | "neutral" | "negative";
}

type StatusType = "success" | "failed" | "unreached";

interface TracerNodeData {
  label: string;
  description: string;
  status: StatusType;
  icon: React.ReactNode;
  metrics?: { label: string; value: string }[];
  [key: string]: unknown;
}

/* ════════════════════════════════════════════════════════
   DATA
   ════════════════════════════════════════════════════════ */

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

const initialNodes: Node<TracerNodeData>[] = [
  {
    id: "1",
    type: "tracer",
    position: { x: 100, y: 40 },
    data: {
      label: "Agent Greeting",
      description: "Opening introduction & rapport building",
      status: "success",
      icon: <MessageSquare className="h-4 w-4" />,
      metrics: [
        { label: "Duration", value: "12s" },
        { label: "Tone", value: "Warm" },
      ],
    },
  },
  {
    id: "2",
    type: "tracer",
    position: { x: 100, y: 260 },
    data: {
      label: "Lead Qualification",
      description: "Assessed team size & pain points",
      status: "success",
      icon: <UserCheck className="h-4 w-4" />,
      metrics: [
        { label: "Score", value: "82/100" },
        { label: "Intent", value: "High" },
      ],
    },
  },
  {
    id: "3",
    type: "tracer",
    position: { x: 100, y: 490 },
    data: {
      label: "Pricing Pitch",
      description: "Presented Growth plan pricing",
      status: "failed",
      icon: <DollarSign className="h-4 w-4" />,
      metrics: [
        { label: "Objection", value: "Price" },
        { label: "Sentiment", value: "−67%" },
      ],
    },
  },
  {
    id: "4",
    type: "tracer",
    position: { x: 100, y: 780 },
    data: {
      label: "Transfer to Human",
      description: "Hand off to live sales rep",
      status: "unreached",
      icon: <ArrowRightLeft className="h-4 w-4" />,
      metrics: [
        { label: "Agent", value: "—" },
        { label: "Wait", value: "—" },
      ],
    },
  },
];

const initialEdges: Edge[] = [
  {
    id: "e1-2",
    source: "1",
    target: "2",
    animated: true,
    style: { stroke: "#22c55e", strokeWidth: 2 },
  },
  {
    id: "e2-3",
    source: "2",
    target: "3",
    animated: true,
    style: { stroke: "#22c55e", strokeWidth: 2 },
  },
  {
    id: "e3-4",
    source: "3",
    target: "4",
    animated: true,
    style: { stroke: "#ef4444", strokeWidth: 2, strokeDasharray: "6 4" },
  },
];

/* ════════════════════════════════════════════════════════
   MICRO-COMPONENTS
   ════════════════════════════════════════════════════════ */

function SentimentDot({ sentiment }: { sentiment?: string }) {
  if (sentiment === "positive")
    return <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />;
  if (sentiment === "negative")
    return <span className="h-1.5 w-1.5 rounded-full bg-red-400" />;
  return <span className="h-1.5 w-1.5 rounded-full bg-zinc-500" />;
}

function StatusBadge({ status }: { status: StatusType }) {
  const map = {
    success: {
      text: "Completed",
      color: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
      Icon: CheckCircle2,
    },
    failed: {
      text: "Failed",
      color: "text-red-400 bg-red-400/10 border-red-400/20",
      Icon: XCircle,
    },
    unreached: {
      text: "Unreached",
      color: "text-zinc-500 bg-zinc-500/10 border-zinc-500/20",
      Icon: CircleDashed,
    },
  };
  const { text, color, Icon } = map[status];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium ${color}`}
    >
      <Icon className="h-3 w-3" />
      {text}
    </span>
  );
}

/* ════════════════════════════════════════════════════════
   CUSTOM REACT FLOW NODE
   ════════════════════════════════════════════════════════ */

function TracerNode({ data }: NodeProps<Node<TracerNodeData>>) {
  const { label, description, status, icon, metrics } = data;

  const borderClass =
    status === "success"
      ? "border-emerald-500/30"
      : status === "failed"
        ? "border-red-500 node-glow-red"
        : "border-zinc-700/40";

  const opacityClass = status === "unreached" ? "opacity-40" : "opacity-100";

  return (
    <div
      className={`group relative min-w-[220px] max-w-[260px] rounded-xl border bg-zinc-900/80 backdrop-blur-sm p-4 transition-all duration-300 hover:bg-zinc-900 ${borderClass} ${opacityClass}`}
    >
      {/* Source / Target Handles */}
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-blue-600 !w-2 !h-2 !border-0"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-blue-600 !w-2 !h-2 !border-0"
      />

      {/* Icon + Title row */}
      <div className="flex items-start gap-3 mb-3">
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
            status === "success"
              ? "bg-emerald-500/10 text-emerald-400"
              : status === "failed"
                ? "bg-red-500/10 text-red-400"
                : "bg-zinc-800 text-zinc-500"
          }`}
        >
          {icon}
        </div>
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-white leading-tight truncate">
            {label}
          </h3>
          <p className="text-[11px] text-zinc-500 leading-snug mt-0.5">
            {description}
          </p>
        </div>
      </div>

      {/* Metrics row */}
      {metrics && metrics.length > 0 && (
        <div className="flex items-center gap-3 border-t border-zinc-800/60 pt-2.5 mt-1">
          {metrics.map((m) => (
            <div key={m.label} className="text-center flex-1">
              <p className="text-[10px] text-zinc-600 uppercase tracking-wider">
                {m.label}
              </p>
              <p className="text-xs font-semibold text-zinc-300">{m.value}</p>
            </div>
          ))}
        </div>
      )}

      {/* Status badge */}
      <div className="mt-3">
        <StatusBadge status={status} />
      </div>

      {/* Failed alert */}
      {status === "failed" && (
        <div className="mt-2.5 flex items-start gap-1.5 rounded-md bg-red-500/5 border border-red-500/20 px-2.5 py-2 text-[11px] text-red-300 leading-snug">
          <AlertTriangle className="h-3 w-3 mt-0.5 shrink-0 text-red-400" />
          Customer objected on pricing and disconnected the call.
        </div>
      )}
    </div>
  );
}

const nodeTypes = { tracer: TracerNode };

/* ════════════════════════════════════════════════════════
   HEADER
   ════════════════════════════════════════════════════════ */

function Header() {
  return (
    <header className="flex items-center justify-between border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md px-6 py-3 z-50">
      {/* Left: Brand */}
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

      {/* Center: Status */}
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

      {/* Right: Controls */}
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

/* ════════════════════════════════════════════════════════
   CALL TRANSCRIPT (LEFT COLUMN)
   ════════════════════════════════════════════════════════ */

function CallTranscript() {
  return (
    <div className="flex max-h-[40vh] lg:max-h-none lg:h-full flex-col rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-hidden animate-fade-up shrink-0 lg:shrink">
      {/* Card Header */}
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

      {/* Call Metadata Bar */}
      <div className="flex items-center gap-4 border-b border-zinc-800/60 px-5 py-2.5 text-[11px] text-zinc-500">
        <span className="flex items-center gap-1">
          <Clock className="h-3 w-3" /> Today 2:34 PM
        </span>
        <span className="flex items-center gap-1">
          <TrendingDown className="h-3 w-3 text-red-400" /> Sentiment dropped at
          pricing
        </span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map((msg, idx) => (
          <div
            key={msg.id}
            className="flex gap-3 animate-fade-up opacity-0"
            style={{
              animationDelay: `${(idx + 1) * 120}ms`,
              animationFillMode: "forwards",
            }}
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

        {/* Drop-off Indicator */}
        <div
          className="flex items-center gap-2 py-2 animate-fade-up opacity-0"
          style={{ animationDelay: "850ms", animationFillMode: "forwards" }}
        >
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-red-500/40 to-transparent" />
          <span className="flex items-center gap-1.5 text-[11px] font-medium text-red-400">
            <AlertTriangle className="h-3 w-3" />
            Call ended — customer disconnected
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-red-500/40 to-transparent" />
        </div>
      </div>

      {/* Card Footer */}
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

/* ════════════════════════════════════════════════════════
   LOGIC CANVAS (RIGHT COLUMN)
   ════════════════════════════════════════════════════════ */

function LogicCanvas() {
  const onInit = useCallback(() => {
    // Canvas ready
  }, []);

  return (
    <div className="relative flex h-[500px] lg:h-full flex-col rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-hidden animate-fade-up delay-200 shrink-0 lg:shrink">
      {/* Overlay Title */}
      <div className="absolute top-4 left-5 z-10 flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-600/15 text-blue-400">
          <Sparkles className="h-3.5 w-3.5" />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-white leading-none">
            AI Flex Mode Path Tracer
          </h2>
          <p className="text-[11px] text-zinc-500 mt-0.5">
            Real-time decision tree · Call #4782
          </p>
        </div>
      </div>

      {/* Legend */}
      <div className="absolute top-4 right-5 z-10 flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-950/80 backdrop-blur-sm px-3 py-2">
        <span className="flex items-center gap-1.5 text-[10px] text-zinc-400">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Success
        </span>
        <span className="flex items-center gap-1.5 text-[10px] text-zinc-400">
          <span className="h-2 w-2 rounded-full bg-red-400" />
          Failed
        </span>
        <span className="flex items-center gap-1.5 text-[10px] text-zinc-400">
          <span className="h-2 w-2 rounded-full bg-zinc-600" />
          Unreached
        </span>
      </div>

      {/* React Flow Canvas */}
      <div className="flex-1">
        <ReactFlow
          nodes={initialNodes}
          edges={initialEdges}
          nodeTypes={nodeTypes}
          onInit={onInit}
          fitView
          fitViewOptions={{ padding: 0.3 }}
          proOptions={{ hideAttribution: true }}
          minZoom={0.4}
          maxZoom={1.5}
          defaultEdgeOptions={{ animated: true }}
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={20}
            size={1}
            color="#1c1c1f"
          />
          <Controls showInteractive={false} position="bottom-right" />
        </ReactFlow>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════
   MAIN PAGE
   ════════════════════════════════════════════════════════ */

export default function Home() {
  return (
    <div className="flex h-screen flex-col bg-black">
      <Header />

      <main className="flex-1 flex flex-col lg:grid lg:grid-cols-[35%_65%] gap-4 p-4 min-h-0 overflow-y-auto lg:overflow-hidden">
        {/* Left: Call Transcript */}
        <CallTranscript />

        {/* Right: Logic Canvas */}
        <LogicCanvas />
      </main>
    </div>
  );
}
