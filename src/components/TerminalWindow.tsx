"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { terminalScript } from "@/data/content";

const toneClass: Record<string, string> = {
  green: "text-term-green",
  cyan: "text-term-cyan",
  amber: "text-term-amber",
  muted: "text-fg-dim",
  fg: "text-fg",
};

type Line =
  | { kind: "cmd"; text: string; done: boolean }
  | { kind: "out"; text: string; tone?: string };

/** Flatten the script into a linear list of typed "commands" and instant "outputs". */
function buildQueue() {
  const q: (
    | { type: "prompt"; text: string }
    | { type: "output"; text: string; tone?: string }
  )[] = [];
  for (const step of terminalScript) {
    q.push({ type: "prompt", text: step.cmd });
    for (const o of step.out) q.push({ type: "output", text: o.text, tone: o.tone });
  }
  return q;
}

export function TerminalWindow() {
  const reduce = useReducedMotion();
  const [lines, setLines] = useState<Line[]>([]);
  const [typing, setTyping] = useState("");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const queue = buildQueue();

    // Reduced motion: render everything instantly.
    if (reduce) {
      setLines(
        queue.map((q) =>
          q.type === "prompt"
            ? { kind: "cmd", text: q.text, done: true }
            : { kind: "out", text: q.text, tone: q.tone }
        )
      );
      return;
    }

    let cancelled = false;
    const push = (fn: () => void, delay: number) => {
      const t = setTimeout(() => {
        if (!cancelled) fn();
      }, delay);
      timers.current.push(t);
    };

    let clock = 500;

    const runStep = (i: number) => {
      if (i >= queue.length) return;
      const item = queue[i];

      if (item.type === "output") {
        push(() => {
          setLines((prev) => [...prev, { kind: "out", text: item.text, tone: item.tone }]);
          runStep(i + 1);
        }, 90);
        return;
      }

      // Prompt: type character by character.
      const text = item.text;
      for (let c = 0; c <= text.length; c++) {
        push(() => setTyping(text.slice(0, c)), clock + c * 55);
      }
      const finished = clock + text.length * 55 + 260;
      push(() => {
        setLines((prev) => [...prev, { kind: "cmd", text, done: true }]);
        setTyping("");
        runStep(i + 1);
      }, finished);
      clock = 0; // subsequent timing handled recursively
    };

    runStep(0);

    return () => {
      cancelled = true;
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
  }, [reduce]);

  return (
    <div className="card overflow-hidden accent-glow">
      {/* title bar */}
      <div className="flex items-center gap-2 border-b border-border bg-bg-elev px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-term-red/80" />
        <span className="h-3 w-3 rounded-full bg-term-amber/80" />
        <span className="h-3 w-3 rounded-full bg-term-green/80" />
        <span className="ml-3 font-mono text-xs text-fg-dim">
          raoof@architect: ~/portfolio
        </span>
      </div>

      {/* body */}
      <div className="min-h-[300px] p-5 font-mono text-[13px] leading-relaxed sm:text-sm">
        {lines.map((line, i) =>
          line.kind === "cmd" ? (
            <div key={i} className="flex gap-2">
              <span className="select-none text-accent-3">$</span>
              <span className="text-fg">{line.text}</span>
            </div>
          ) : (
            <div key={i} className={`pl-4 ${toneClass[line.tone ?? "muted"]}`}>
              {line.text}
            </div>
          )
        )}

        {/* live typing line */}
        {typing !== "" && (
          <div className="flex gap-2">
            <span className="select-none text-accent-3">$</span>
            <span className="text-fg">
              {typing}
              <span className="blink ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-accent-3" />
            </span>
          </div>
        )}

        {/* idle cursor when nothing is typing */}
        {typing === "" && (
          <div className="flex gap-2">
            <span className="select-none text-accent-3">$</span>
            <span className="blink inline-block h-4 w-2 translate-y-0.5 bg-accent-3" />
          </div>
        )}
      </div>
    </div>
  );
}
