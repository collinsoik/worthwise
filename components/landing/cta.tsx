"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="relative px-6 py-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#1a1429] via-black to-[#0f0a1d] p-12 text-center md:p-20"
      >
        <div className="absolute -top-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#b89dff]/20 blur-3xl pointer-events-none" />
        <div className="relative">
          <h2 className="text-balance text-4xl font-semibold tracking-tight md:text-6xl">
            <span className="text-gradient-accent">
              Your future starts with knowing your value.
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
            Try WorthWise on your next offer. No account. No friction. Just the
            answer you actually came for.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/analyze">
              <Button size="lg">
                Analyze my offer
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/results">
              <Button size="lg" variant="outline">
                Try the demo first
              </Button>
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
