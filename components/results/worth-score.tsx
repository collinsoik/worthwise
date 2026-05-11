"use client";

import { motion } from "motion/react";
import type { WorthIndexResult } from "@/lib/sample-data";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

export function WorthScore({ data }: { data: WorthIndexResult }) {
  const score = data.worthIndex;
  const circumference = 2 * Math.PI * 90;
  const offset = circumference - (score / 100) * circumference;

  const verdict =
    score >= 80
      ? { tone: "success" as const, label: "Strong offer" }
      : score >= 65
      ? { tone: "accent" as const, label: "Solid — negotiate" }
      : score >= 50
      ? { tone: "warning" as const, label: "Below market" }
      : { tone: "danger" as const, label: "Walk if you can" };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-8 md:p-12">
      <div className="absolute -top-32 -right-20 h-80 w-80 rounded-full bg-[#b89dff]/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#5eead4]/10 blur-3xl pointer-events-none" />

      <div className="relative grid items-center gap-10 md:grid-cols-[auto_1fr]">
        {/* Radial score */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto flex h-56 w-56 items-center justify-center"
        >
          <svg viewBox="0 0 200 200" className="absolute inset-0 -rotate-90">
            <defs>
              <linearGradient id="scoreGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#d4b4ff" />
                <stop offset="100%" stopColor="#7a5cff" />
              </linearGradient>
            </defs>
            <circle
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="6"
            />
            <motion.circle
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke="url(#scoreGrad)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            />
          </svg>
          <div className="relative text-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="text-[11px] uppercase tracking-[0.15em] text-muted"
            >
              Worth Index™
            </motion.div>
            <div className="mt-1 flex items-baseline justify-center gap-1">
              <CountUp value={score} className="text-6xl font-semibold text-gradient-accent" />
              <span className="text-2xl text-muted">/100</span>
            </div>
          </div>
        </motion.div>

        {/* Verdict */}
        <div>
          <Badge tone={verdict.tone} className="mb-4">
            {verdict.label}
          </Badge>
          <h1 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            <span className="text-gradient-accent">{data.verdict}</span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            {data.oneLineSummary}
          </p>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            <div>
              <span className="text-muted/60">Role · </span>
              <span className="text-white">{data.role}</span>
            </div>
            <div>
              <span className="text-muted/60">Company · </span>
              <span className="text-white">{data.company}</span>
            </div>
            <div>
              <span className="text-muted/60">Location · </span>
              <span className="text-white">{data.location}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Breakdown */}
      <div className="relative mt-12 grid gap-4 border-t border-white/[0.06] pt-10 md:grid-cols-2 lg:grid-cols-3">
        {data.breakdown.map((row, i) => (
          <BreakdownRow key={row.label} row={row} delay={0.4 + i * 0.08} />
        ))}
      </div>
    </div>
  );
}

function BreakdownRow({
  row,
  delay,
}: {
  row: WorthIndexResult["breakdown"][number];
  delay: number;
}) {
  const Icon =
    row.trend === "up"
      ? TrendingUp
      : row.trend === "down"
      ? TrendingDown
      : Minus;
  const iconColor =
    row.trend === "up"
      ? "text-[#5eead4]"
      : row.trend === "down"
      ? "text-[#fb7185]"
      : "text-muted";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="space-y-2.5"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Icon className={`h-3.5 w-3.5 ${iconColor}`} />
          {row.label}
        </div>
        <span className="text-lg font-semibold tabular-nums">{row.score}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${row.score}%` }}
          transition={{ delay: delay + 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="h-full rounded-full bg-gradient-to-r from-[#d4b4ff] to-[#7a5cff]"
        />
      </div>
      <p className="text-xs leading-relaxed text-muted">{row.note}</p>
    </motion.div>
  );
}

function CountUp({ value, className }: { value: number; className?: string }) {
  return (
    <motion.span
      className={className}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
    >
      {value}
    </motion.span>
  );
}
