"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, FileText, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Nav } from "@/components/nav";
import { SAMPLE_OFFER_TEXT } from "@/lib/sample-data";

export default function AnalyzePage() {
  const router = useRouter();
  const [step, setStep] = useState<"input" | "analyzing">("input");
  const [text, setText] = useState("");
  const [progressMessage, setProgressMessage] = useState("Reading your offer…");

  async function handleAnalyze() {
    if (!text.trim()) return;
    setStep("analyzing");

    const messages = [
      "Reading your offer…",
      "Modeling tax and cost of living…",
      "Scanning for hidden language…",
      "Calculating your real value…",
      "Projecting future scenarios…",
      "Almost there…",
    ];

    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % messages.length;
      setProgressMessage(messages[i]);
    }, 900);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ offerText: text }),
      });
      const data = await res.json();
      sessionStorage.setItem("worthwise:last-analysis", JSON.stringify(data));
      sessionStorage.setItem("worthwise:last-input", text);
      clearInterval(interval);
      // small dramatic pause for the reveal
      setTimeout(() => router.push("/results"), 600);
    } catch {
      clearInterval(interval);
      // fall back to demo
      sessionStorage.removeItem("worthwise:last-analysis");
      sessionStorage.setItem("worthwise:last-input", text);
      router.push("/results");
    }
  }

  return (
    <main className="relative min-h-screen">
      <Nav />
      <div className="absolute inset-0 bg-radial-glow pointer-events-none" />

      <div className="relative mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 pt-32 pb-20">
        <AnimatePresence mode="wait">
          {step === "input" && (
            <motion.div
              key="input"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] uppercase tracking-wider text-muted">
                <Sparkles className="h-3 w-3 text-[#d4b4ff]" /> Step 1 of 1
              </div>
              <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">
                <span className="text-gradient">Paste your offer.</span>
                <br />
                <span className="text-gradient-accent">We'll do the rest.</span>
              </h1>
              <p className="mt-4 max-w-lg text-muted">
                Internship, full-time, hourly — anything. Paste the email, the
                PDF text, or the listing. WorthWise handles the formatting.
              </p>

              <div className="mt-10">
                <div className="relative">
                  <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Paste your offer letter, job listing, or recruiter email here…"
                    rows={14}
                    className="w-full resize-none rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 text-sm leading-relaxed text-white placeholder:text-muted/60 focus:border-[#b89dff]/40 focus:outline-none focus:ring-2 focus:ring-[#b89dff]/20"
                  />
                  <div className="absolute bottom-4 right-4 text-[11px] text-muted">
                    {text.length} chars
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    onClick={() => setText(SAMPLE_OFFER_TEXT)}
                    className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-white"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    Use a sample internship offer
                  </button>

                  <Button
                    onClick={handleAnalyze}
                    disabled={!text.trim()}
                    size="lg"
                  >
                    Analyze with AI
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          )}

          {step === "analyzing" && (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-32 text-center"
            >
              <div className="relative">
                <div className="absolute inset-0 -m-12 animate-pulse-glow rounded-full" />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="relative flex h-24 w-24 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-[#1a1429] to-black"
                >
                  <Sparkles className="h-8 w-8 text-[#d4b4ff]" />
                </motion.div>
              </div>

              <div className="mt-10 flex items-center gap-3 text-lg">
                <Loader2 className="h-4 w-4 animate-spin text-muted" />
                <AnimatePresence mode="wait">
                  <motion.span
                    key={progressMessage}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.3 }}
                  >
                    {progressMessage}
                  </motion.span>
                </AnimatePresence>
              </div>
              <div className="mt-3 max-w-md text-sm text-muted">
                Building your Worth Index, decoding jargon, and projecting two
                futures — all locally, all yours.
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
