"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Animated schematic of a secure agentic AI system.
 * Coordinate space is 0..760 (x) by 0..400 (y); scales responsively.
 * Node widths are sized to fit their text so labels never overflow.
 */

type Kind = "io" | "core" | "agent" | "tool" | "data";

type Node = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  kind: Kind;
};

const H = 64;

const nodes: Node[] = [
  { id: "user", x: 12, y: 168, w: 158, h: H, label: "User", sub: "request + identity", kind: "io" },
  { id: "gateway", x: 214, y: 168, w: 204, h: H, label: "LLM Gateway", sub: "anonymize · defend · route", kind: "core" },
  { id: "router", x: 462, y: 44, w: 150, h: H, label: "Model Router", sub: "by data class", kind: "core" },
  { id: "agents", x: 462, y: 168, w: 150, h: H, label: "Agents", sub: "LangGraph", kind: "agent" },
  { id: "mcp", x: 462, y: 292, w: 150, h: H, label: "MCP Tools", sub: "private", kind: "tool" },
  { id: "rag", x: 656, y: 168, w: 92, h: H, label: "RAG", sub: "vector", kind: "data" },
];

const edges: [string, string][] = [
  ["user", "gateway"],
  ["gateway", "router"],
  ["gateway", "agents"],
  ["gateway", "mcp"],
  ["agents", "rag"],
  ["agents", "mcp"],
];

const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

/** Build a smooth cubic path between two nodes. */
function edgePath(aId: string, bId: string) {
  const a = byId[aId];
  const b = byId[bId];

  // Same column → vertical connection (top/bottom anchors).
  if (Math.abs(a.x - b.x) < 40) {
    const cx = a.x + a.w / 2;
    const fromY = b.y > a.y ? a.y + a.h : a.y;
    const toY = b.y > a.y ? b.y : b.y + b.h;
    const dy = (toY - fromY) * 0.5;
    return `M ${cx} ${fromY} C ${cx} ${fromY + dy}, ${cx} ${toY - dy}, ${cx} ${toY}`;
  }

  // Left → right connection (right anchor to left anchor).
  const from = { x: a.x + a.w, y: a.y + a.h / 2 };
  const to = { x: b.x, y: b.y + b.h / 2 };
  const dx = (to.x - from.x) * 0.5;
  return `M ${from.x} ${from.y} C ${from.x + dx} ${from.y}, ${to.x - dx} ${to.y}, ${to.x} ${to.y}`;
}

const kindColor: Record<Kind, string> = {
  io: "var(--fg-dim)",
  core: "var(--accent)",
  agent: "var(--accent-3)",
  tool: "var(--term-cyan)",
  data: "var(--term-green)",
};

export function ArchitectureGraph() {
  const reduce = useReducedMotion();

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-border bg-bg-elev/60 p-2">
      <svg
        viewBox="0 0 760 400"
        className="w-full"
        role="img"
        aria-label="Diagram: a user request flows into a secure LLM gateway that anonymizes data, defends against prompt injection, and routes to a model router, agents, and private MCP tools, with RAG providing grounded retrieval."
      >
        <defs>
          <linearGradient id="edge" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--accent-2)" stopOpacity="0.1" />
            <stop offset="50%" stopColor="var(--accent-3)" stopOpacity="0.95" />
            <stop offset="100%" stopColor="var(--term-cyan)" stopOpacity="0.1" />
          </linearGradient>
          <filter id="glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* edges */}
        {edges.map(([a, b], i) => {
          const d = edgePath(a, b);
          return (
            <g key={`${a}-${b}`}>
              <path d={d} fill="none" stroke="var(--border-bright)" strokeWidth={1.5} />
              {!reduce && (
                <motion.path
                  d={d}
                  fill="none"
                  stroke="url(#edge)"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeDasharray="16 240"
                  initial={{ strokeDashoffset: 256 }}
                  animate={{ strokeDashoffset: [256, 0] }}
                  transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    ease: "linear",
                    delay: i * 0.32,
                  }}
                />
              )}
            </g>
          );
        })}

        {/* nodes */}
        {nodes.map((n, i) => {
          const color = kindColor[n.kind];
          return (
            <motion.g
              key={n.id}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <rect
                x={n.x}
                y={n.y}
                width={n.w}
                height={n.h}
                rx={10}
                fill="var(--bg-card)"
                stroke={color}
                strokeOpacity={0.55}
                strokeWidth={1.4}
              />
              <rect
                x={n.x}
                y={n.y + 8}
                width={3}
                height={n.h - 16}
                rx={1.5}
                fill={color}
                filter="url(#glow)"
              />
              <text
                x={n.x + 18}
                y={n.y + (n.sub ? 28 : n.h / 2 + 5)}
                fill="var(--fg)"
                fontSize="14"
                fontFamily="var(--font-mono)"
                fontWeight={600}
              >
                {n.label}
              </text>
              {n.sub && (
                <text
                  x={n.x + 18}
                  y={n.y + 46}
                  fill="var(--fg-dim)"
                  fontSize="10.5"
                  fontFamily="var(--font-mono)"
                >
                  {n.sub}
                </text>
              )}
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}
