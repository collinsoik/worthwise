"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Languages } from "lucide-react";
import type { WorthIndexResult } from "@/lib/sample-data";

export function Jargon({ items }: { items: WorthIndexResult["jargon"] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] p-8 md:p-12">
      <div className="relative">
        <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#22d3ee]">
          <Languages className="h-3 w-3" /> Offer Translator
        </div>
        <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          Plain English,{" "}
          <span className="text-gradient-accent">no condescension.</span>
        </h2>
        <p className="mt-3 max-w-xl text-muted">
          The terms in your offer, translated like an older sister would —
          straight talk, real examples, zero jargon flexes.
        </p>

        <div className="mt-8 space-y-2">
          {items.map((item, i) => (
            <motion.div
              key={item.term}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.02]"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-white/[0.02]"
              >
                <span className="text-base font-medium">{item.term}</span>
                <ChevronDown
                  className={`h-4 w-4 text-muted transition-transform ${
                    open === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-3 px-5 pb-5 text-sm leading-relaxed">
                      <p className="text-white/90">{item.explanation}</p>
                      <p className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3 text-muted">
                        <span className="text-[#22d3ee]">Example: </span>
                        {item.example}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
