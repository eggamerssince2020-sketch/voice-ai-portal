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
  CheckCircle2,
  XCircle,
  CircleDashed,
  MessageSquare,
  UserCheck,
  DollarSign,
  ArrowRightLeft,
  Sparkles,
  AlertTriangle,
} from "lucide-react";

/* ─── Custom Node Types ──────────────────────────── */

type StatusType = "success" | "failed" | "unreached";

interface TracerNodeData {
  label: string;
  description: string;
  status: StatusType;
  icon: React.ReactNode;
  metrics?: { label: string; value: string }[];
  [key: string]: unknown;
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

/* ─── Node & Edge Data ───────────────────────────── */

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

const nodeTypes = { tracer: TracerNode };

/* ─── Canvas Component ───────────────────────────── */

export default function LogicCanvas() {
  const onInit = useCallback(() => {
    // Canvas ready
  }, []);

  return (
    <div className="relative flex h-full flex-col rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-hidden animate-fade-up delay-200">
      {/* ── Overlay Title ────────────────────────── */}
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

      {/* ── Legend ────────────────────────────────── */}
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

      {/* ── React Flow Canvas ────────────────────── */}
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
          <Controls
            showInteractive={false}
            position="bottom-right"
          />
        </ReactFlow>
      </div>
    </div>
  );
}
