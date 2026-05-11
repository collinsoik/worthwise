"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pt-40 pb-32">
      <div className="absolute inset-0 bg-radial-glow pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-[600px] bg-mesh opacity-40 pointer-events-none" />

      {/* Animated orb */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-1/2 top-32 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-[#b89dff]/10 blur-[120px] pointer-events-none"
      />

      <div className="relative mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs"
        >
          <Sparkles className="h-3 w-3 text-[#d4b4ff]" />
          <span className="text-muted">
            AI-powered career & financial confidence
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-balance text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl lg:text-[88px]"
        >
          <span className="text-gradient">Know your worth</span>
          <br />
          <span className="text-gradient-accent">before accepting theirs.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mx-auto mt-7 max-w-2xl text-balance text-lg leading-relaxed text-muted md:text-xl"
        >
          WorthWise translates job offers, exposes hidden costs, and turns
          hesitation into confident negotiation — built for the next generation
          of women entering their careers.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Link href="/analyze">
            <Button size="lg">
              Analyze your offer
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/results">
            <Button size="lg" variant="outline">
              See live demo
            </Button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-6 text-xs text-muted"
        >
          No sign-up. No spreadsheets. Just clarity.
        </motion.div>
      </div>

      {/* Floating preview card */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto mt-24 max-w-4xl px-4"
      >
        <HeroPreview />
      </motion.div>
    </section>
  );
}

function HeroPreview() {
  return (
    <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-1.5 shadow-[0_30px_120px_-30px_rgba(184,157,255,0.25)]">
      <div className="rounded-[22px] border border-white/[0.06] bg-black/60 p-6 backdrop-blur-2xl md:p-8">
        <div className="flex items-start justify-between gap-6 border-b border-white/[0.06] pb-6">
          <div>
            <div className="text-xs uppercase tracking-[0.15em] text-muted">
              Worth Index™
            </div>
            <div className="mt-2 text-sm text-white/80">
              Software Engineering Intern · Northwind Capital
            </div>
          </div>
          <ScorePill />
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-5 pt-6 md:grid-cols-3">
          {[
            { label: "Compensation Fairness", score: 78 },
            { label: "Growth Potential", score: 82 },
            { label: "Work-Life Balance", score: 62 },
            { label: "Negotiation Opportunity", score: 88 },
            { label: "Benefits Quality", score: 70 },
            { label: "Independence Potential", score: 64 },
          ].map((row, i) => (
            <motion.div
              key={row.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1 + i * 0.08 }}
              className="space-y-2"
            >
              <div className="flex justify-between text-[11px] text-muted">
                <span>{row.label}</span>
                <span className="font-medium text-white">{row.score}</span>
              </div>
              <div className="h-1 overflow-hidden rounded-full bg-white/[0.06]">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${row.score}%` }}
                  transition={{ delay: 1.2 + i * 0.08, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full rounded-full bg-gradient-to-r from-[#d4b4ff] to-[#7a5cff]"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ScorePill() {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200 }}
      className="flex flex-col items-end"
    >
      <div className="flex items-baseline gap-1.5">
        <span className="text-4xl font-semibold text-gradient-accent">74</span>
        <span className="text-sm text-muted">/100</span>
      </div>
      <div className="mt-1 text-[10px] uppercase tracking-wider text-[#5eead4]">
        Solid — negotiate
      </div>
    </motion.div>
  );
}
