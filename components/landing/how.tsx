"use client";

import { motion } from "motion/react";

const steps = [
  {
    num: "01",
    title: "Paste your offer",
    body: "Drop in the email, the PDF, or just the bullet points. We handle the messy formatting.",
  },
  {
    num: "02",
    title: "AI does the math you weren't taught",
    body: "Taxes, rent, commute, hidden expectations, market rate, negotiation leverage — modeled in seconds.",
  },
  {
    num: "03",
    title: "Walk in already knowing the answer",
    body: "Get the Worth Index, a confident counter-offer email, and a simulation of where each decision actually leads.",
  },
];

export function How() {
  return (
    <section id="how" className="relative border-t border-white/[0.05] px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-20 max-w-2xl text-center"
        >
          <div className="mb-4 text-xs uppercase tracking-[0.15em] text-[#5eead4]">
            How it works
          </div>
          <h2 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">
            <span className="text-gradient">From confusion</span>{" "}
            <span className="text-gradient-accent">to conviction.</span>
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative rounded-2xl border border-white/[0.06] bg-white/[0.02] p-8"
            >
              <div className="mb-8 text-sm font-medium text-[#d4b4ff]">
                {s.num}
              </div>
              <h3 className="mb-3 text-2xl font-semibold tracking-tight">
                {s.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
