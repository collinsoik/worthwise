"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, TrendingUp } from "lucide-react";
import type { WorthIndexResult } from "@/lib/sample-data";
import { formatCurrency } from "@/lib/utils";

export function FuturePaths({
  data,
}: {
  data: WorthIndexResult["futurePaths"];
}) {
  const [active, setActive] = useState<"A" | "B">("B");
  const path = active === "A" ? data.pathA : data.pathB;
  const isB = active === "B";

  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#0d0a1a] via-black to-[#0a0a14] p-8 md:p-14">
      <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#7a5cff]/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 right-0 h-72 w-72 rounded-full bg-[#5eead4]/10 blur-3xl pointer-events-none" />

      <div className="relative">
        <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#d4b4ff]">
          <Sparkles className="h-3 w-3" /> Future Path Simulator
        </div>
        <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-5xl">
          <span className="text-gradient">Two paths.</span>{" "}
          <span className="text-gradient-accent">Ten years apart.</span>
        </h2>

        {/* Delta headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-8 max-w-3xl rounded-2xl border border-[#b89dff]/20 bg-gradient-to-br from-[#b89dff]/10 to-transparent p-6"
        >
          <div className="flex items-start gap-3">
            <TrendingUp className="mt-0.5 h-5 w-5 shrink-0 text-[#d4b4ff]" />
            <p className="text-lg leading-relaxed text-white md:text-xl">
              {data.delta.headline}
            </p>
          </div>
        </motion.div>

        {/* Toggle */}
        <div className="mt-10 inline-flex rounded-full border border-white/10 bg-white/[0.02] p-1">
          <button
            onClick={() => setActive("A")}
            className={`relative rounded-full px-5 py-2 text-sm font-medium transition-colors ${
              active === "A" ? "text-black" : "text-muted hover:text-white"
            }`}
          >
            {active === "A" && (
              <motion.div
                layoutId="path-pill"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="absolute inset-0 rounded-full bg-white"
              />
            )}
            <span className="relative">Path A · Accept as-is</span>
          </button>
          <button
            onClick={() => setActive("B")}
            className={`relative rounded-full px-5 py-2 text-sm font-medium transition-colors ${
              active === "B" ? "text-black" : "text-muted hover:text-white"
            }`}
          >
            {active === "B" && (
              <motion.div
                layoutId="path-pill"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="absolute inset-0 rounded-full bg-white"
              />
            )}
            <span className="relative">Path B · Negotiate</span>
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="mt-8 grid gap-6 md:grid-cols-3"
          >
            <Stat
              label="Lifetime earnings"
              value={formatCurrency(path.lifetimeEarnings)}
              accent={isB ? "good" : "neutral"}
            />
            <Stat
              label="Financial independence in"
              value={`${path.independenceYear} yrs`}
              accent={isB ? "good" : "warn"}
            />
            <Stat
              label="Stress trajectory"
              value={`${path.stressLevel}/100`}
              accent={isB ? "good" : "warn"}
              inverse
              fill={path.stressLevel}
            />
          </motion.div>
        </AnimatePresence>

        {/* Timeline */}
        <div className="mt-10">
          <div className="text-xs uppercase tracking-[0.15em] text-muted">
            10-year trajectory · {path.title}
          </div>
          <div className="mt-6">
            <Timeline path={path} key={active} />
          </div>
        </div>

        <div className="mt-8 rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
          <div className="text-xs uppercase tracking-wider text-muted">
            {path.title}
          </div>
          <div className="mt-1 text-base leading-relaxed text-white/85">
            {path.subtitle}
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  accent,
  inverse,
  fill,
}: {
  label: string;
  value: string;
  accent: "good" | "warn" | "neutral";
  inverse?: boolean;
  fill?: number;
}) {
  const color =
    accent === "good"
      ? "text-[#5eead4]"
      : accent === "warn"
      ? "text-[#fbbf24]"
      : "text-white";
  return (
    <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
      <div className="text-xs uppercase tracking-wider text-muted">
        {label}
      </div>
      <div className={`mt-2 text-3xl font-semibold tracking-tight ${color}`}>
        {value}
      </div>
      {fill !== undefined && (
        <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/[0.06]">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${fill}%` }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className={`h-full rounded-full ${
              inverse && fill > 60
                ? "bg-gradient-to-r from-[#fb7185] to-[#fbbf24]"
                : "bg-gradient-to-r from-[#5eead4] to-[#22d3ee]"
            }`}
          />
        </div>
      )}
    </div>
  );
}

function Timeline({
  path,
}: {
  path: WorthIndexResult["futurePaths"]["pathA"];
}) {
  return (
    <div className="relative">
      <div className="absolute left-0 right-0 top-5 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="relative grid grid-cols-2 gap-4 md:grid-cols-4">
        {path.milestones.map((m, i) => (
          <motion.div
            key={m.year}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
            className="relative"
          >
            <div className="flex flex-col items-start">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3 + i * 0.15, type: "spring" }}
                className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#b89dff]/30 bg-[#1a1429]"
              >
                <div className="h-2 w-2 rounded-full bg-gradient-to-br from-[#d4b4ff] to-[#7a5cff]" />
              </motion.div>
              <div className="mt-4 text-xs uppercase tracking-wider text-muted">
                Year {m.year}
              </div>
              <div className="mt-1 text-sm font-medium leading-snug">
                {m.label}
              </div>
              <div className="mt-1 text-base font-semibold text-gradient-accent">
                {m.value}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
