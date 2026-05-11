"use client";

import { motion } from "motion/react";
import type { WorthIndexResult } from "@/lib/sample-data";
import { formatCurrency } from "@/lib/utils";

export function RealValue({ data }: { data: WorthIndexResult["realValue"] }) {
  const drop = ((data.advertised - data.effective) / data.advertised) * 100;

  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] p-8 md:p-12">
      <div className="absolute -right-32 top-0 h-72 w-72 rounded-full bg-[#fbbf24]/8 blur-3xl pointer-events-none" />

      <div className="relative">
        <div className="mb-2 text-xs uppercase tracking-[0.15em] text-[#fbbf24]">
          Real Value Calculator
        </div>
        <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          What the offer{" "}
          <span className="text-gradient-accent">actually pays you.</span>
        </h2>

        <div className="mt-10 grid items-center gap-8 md:grid-cols-2">
          <div className="space-y-6">
            <div>
              <div className="text-xs uppercase tracking-wider text-muted">
                Advertised
              </div>
              <div className="mt-1 text-2xl font-semibold text-white/40 line-through decoration-[#fb7185]/40">
                {formatCurrency(data.advertised)}
                <span className="ml-2 text-sm font-normal text-muted/60 no-underline">
                  · ${data.advertisedHourly}/hr
                </span>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="text-xs uppercase tracking-wider text-[#5eead4]">
                Real effective compensation
              </div>
              <div className="mt-1 flex items-baseline gap-3">
                <span className="text-5xl font-semibold text-gradient-accent">
                  {formatCurrency(data.effective)}
                </span>
              </div>
              <div className="mt-1 text-base text-muted">
                ≈{" "}
                <span className="text-white">${data.effectiveHourly}/hr</span>{" "}
                after your real costs
              </div>
            </motion.div>

            <div className="rounded-xl border border-[#fb7185]/20 bg-[#fb7185]/5 p-4 text-sm">
              <span className="text-[#fb7185]">
                That's a {Math.round(drop)}% drop
              </span>{" "}
              from the headline number — a gap the brochure doesn't show.
            </div>
          </div>

          {/* Deductions */}
          <div className="space-y-3">
            <div className="text-xs uppercase tracking-wider text-muted">
              Where it actually goes
            </div>
            {data.deductions.map((d, i) => (
              <motion.div
                key={d.label}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.08 }}
                className="flex items-start justify-between gap-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4"
              >
                <div className="flex-1">
                  <div className="text-sm font-medium">{d.label}</div>
                  <div className="mt-0.5 text-xs text-muted">{d.note}</div>
                </div>
                <div className="text-sm font-semibold tabular-nums text-[#fb7185]">
                  −{formatCurrency(d.amount)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
