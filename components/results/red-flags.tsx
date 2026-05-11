"use client";

import { motion } from "motion/react";
import { AlertTriangle, AlertCircle, Info } from "lucide-react";
import type { WorthIndexResult } from "@/lib/sample-data";
import { Badge } from "@/components/ui/badge";

export function RedFlags({ flags }: { flags: WorthIndexResult["redFlags"] }) {
  const severityCount = {
    high: flags.filter((f) => f.severity === "high").length,
    medium: flags.filter((f) => f.severity === "medium").length,
    low: flags.filter((f) => f.severity === "low").length,
  };

  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] p-8 md:p-12">
      <div className="absolute -left-32 -bottom-32 h-72 w-72 rounded-full bg-[#fb7185]/8 blur-3xl pointer-events-none" />

      <div className="relative">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-2 text-xs uppercase tracking-[0.15em] text-[#fb7185]">
              Hidden Red Flag Detector
            </div>
            <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
              The words{" "}
              <span className="text-gradient-accent">that hide the risk.</span>
            </h2>
          </div>

          <div className="flex gap-2">
            {severityCount.high > 0 && (
              <Badge tone="danger">{severityCount.high} high</Badge>
            )}
            {severityCount.medium > 0 && (
              <Badge tone="warning">{severityCount.medium} medium</Badge>
            )}
            {severityCount.low > 0 && (
              <Badge tone="neutral">{severityCount.low} low</Badge>
            )}
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {flags.map((flag, i) => (
            <FlagCard key={flag.title} flag={flag} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FlagCard({
  flag,
  delay,
}: {
  flag: WorthIndexResult["redFlags"][number];
  delay: number;
}) {
  const config = {
    high: {
      Icon: AlertCircle,
      color: "text-[#fb7185]",
      bg: "bg-[#fb7185]/[0.06] border-[#fb7185]/20",
      tone: "danger" as const,
    },
    medium: {
      Icon: AlertTriangle,
      color: "text-[#fbbf24]",
      bg: "bg-[#fbbf24]/[0.05] border-[#fbbf24]/15",
      tone: "warning" as const,
    },
    low: {
      Icon: Info,
      color: "text-muted",
      bg: "bg-white/[0.02] border-white/[0.08]",
      tone: "neutral" as const,
    },
  }[flag.severity];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className={`rounded-2xl border p-6 ${config.bg}`}
    >
      <div className="flex items-center gap-2">
        <config.Icon className={`h-4 w-4 ${config.color}`} />
        <Badge tone={config.tone}>{flag.severity}</Badge>
      </div>
      <h3 className="mt-4 text-lg font-semibold tracking-tight">{flag.title}</h3>
      <blockquote className="mt-3 border-l-2 border-white/15 pl-3 text-sm italic leading-relaxed text-muted">
        "{flag.quote}"
      </blockquote>
      <p className="mt-3 text-sm leading-relaxed text-white/80">
        {flag.explanation}
      </p>
    </motion.div>
  );
}
