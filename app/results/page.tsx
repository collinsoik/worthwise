"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { WorthScore } from "@/components/results/worth-score";
import { RealValue } from "@/components/results/real-value";
import { RedFlags } from "@/components/results/red-flags";
import { Jargon } from "@/components/results/jargon";
import { FuturePaths } from "@/components/results/future-paths";
import { ConfidenceGap } from "@/components/results/confidence-gap";
import { NegotiationCopilot } from "@/components/results/negotiation-copilot";
import { SAMPLE_RESULT, type WorthIndexResult } from "@/lib/sample-data";

export default function ResultsPage() {
  const [data, setData] = useState<WorthIndexResult>(SAMPLE_RESULT);
  const [isDemoMode, setIsDemoMode] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = sessionStorage.getItem("worthwise:last-analysis");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // Merge with sample to ensure all fields exist
        setData({ ...SAMPLE_RESULT, ...parsed });
        setIsDemoMode(false);
      } catch {
        // fall back
      }
    }
  }, []);

  return (
    <main className="relative">
      <Nav />

      <div className="mx-auto max-w-7xl px-6 pt-32 pb-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex items-center justify-between"
        >
          <Link
            href="/analyze"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to analyze
          </Link>
          {isDemoMode && (
            <div className="text-xs uppercase tracking-wider text-[#d4b4ff]">
              Demo · Sample analysis
            </div>
          )}
        </motion.div>

        <div className="space-y-6">
          {/* MAIN — Worth Index */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <WorthScore data={data} />
          </motion.section>

          {/* Real Value */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <RealValue data={data.realValue} />
          </motion.section>

          {/* Future Paths */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <FuturePaths data={data.futurePaths} />
          </motion.section>

          {/* Confidence Gap */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <ConfidenceGap />
          </motion.section>

          {/* Negotiation Copilot */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <NegotiationCopilot data={data.negotiation} />
          </motion.section>

          {/* Jargon */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <Jargon items={data.jargon} />
          </motion.section>

          {/* Red Flags */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <RedFlags flags={data.redFlags} />
          </motion.section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
