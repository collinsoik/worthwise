"use client";

import { motion } from "motion/react";
import {
  Compass,
  Languages,
  TrendingUp,
  MessageSquareHeart,
  AlertTriangle,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: Compass,
    title: "Worth Index™",
    headline: "One score. Six dimensions. Total clarity.",
    body: "We score your offer across compensation, growth, balance, benefits, negotiation upside, and independence — so you see the whole picture, not just the salary.",
    accent: "from-[#d4b4ff] to-[#7a5cff]",
  },
  {
    icon: Languages,
    title: "Offer Translator",
    headline: "401(k)? RSUs? Vesting? Explained like a sister would.",
    body: "Plain English for every term, with examples that actually make sense. No condescension, no jargon flexes.",
    accent: "from-[#a5f3fc] to-[#22d3ee]",
  },
  {
    icon: TrendingUp,
    title: "Real Value Calculator",
    headline: "Your $28/hr might really be $20.10/hr.",
    body: "We model taxes, rent, commute, and unpaid overtime risk so you know what the offer is actually worth — not what the brochure says.",
    accent: "from-[#fde68a] to-[#fbbf24]",
  },
  {
    icon: MessageSquareHeart,
    title: "Confidence Gap AI",
    headline: "Stop apologizing in negotiation emails.",
    body: "Paste your draft — we flag minimizing language, hedging, and self-undervaluing phrases, then rewrite them with quiet authority.",
    accent: "from-[#fbcfe8] to-[#f472b6]",
  },
  {
    icon: Sparkles,
    title: "Future Path Simulator",
    headline: "See the next decade of two decisions.",
    body: "Cinematic projections of accept-as-is vs. negotiate, with lifetime earnings, financial independence year, and stress trajectory.",
    accent: "from-[#bbf7d0] to-[#5eead4]",
  },
  {
    icon: AlertTriangle,
    title: "Red Flag Detector",
    headline: "'Fast-paced' is sometimes code for burnout.",
    body: "We parse offer letters and listings for language that signals invisible labor, unpaid overtime, or unclear promotion paths.",
    accent: "from-[#fecaca] to-[#fb7185]",
  },
];

export function Features() {
  return (
    <section id="features" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-20 max-w-2xl text-center"
        >
          <div className="mb-4 text-xs uppercase tracking-[0.15em] text-[#d4b4ff]">
            What's inside
          </div>
          <h2 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">
            <span className="text-gradient">Six tools.</span>{" "}
            <span className="text-gradient-accent">One conviction.</span>
          </h2>
          <p className="mt-5 text-lg text-muted">
            Every feature is built around a single belief: you deserve to walk
            into negotiation already knowing the answer.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] p-7 transition-all hover:border-white/[0.12] hover:bg-white/[0.04]"
            >
              <div
                className={`absolute -inset-x-20 -top-32 h-40 bg-gradient-to-b ${f.accent} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20`}
              />
              <div className="relative">
                <div className={`mb-6 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br ${f.accent}`}>
                  <f.icon className="h-4 w-4 text-black" strokeWidth={2} />
                </div>
                <div className="mb-2 text-xs uppercase tracking-wider text-muted">
                  {f.title}
                </div>
                <h3 className="mb-3 text-xl font-medium leading-snug tracking-tight">
                  {f.headline}
                </h3>
                <p className="text-sm leading-relaxed text-muted">{f.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
