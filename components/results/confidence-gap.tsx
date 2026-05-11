"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Mic,
  Wand2,
  Loader2,
  Heart,
  Copy,
  Check,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SAMPLE_NEGOTIATION_DRAFT } from "@/lib/sample-data";

type ConfidenceResult = {
  confidenceScore: number;
  negotiationStrength: number;
  issues: { phrase: string; type: string; impact: string }[];
  rewrite: string;
  rewriteInsight: string;
};

const SAMPLE_RESULT: ConfidenceResult = {
  confidenceScore: 34,
  negotiationStrength: 28,
  issues: [
    {
      phrase: "I was just wondering if maybe",
      type: "Hedging",
      impact:
        "Stacked qualifiers ('just', 'wondering', 'maybe') signal you don't believe you deserve the ask.",
    },
    {
      phrase: "if it's not too much trouble",
      type: "Minimizing",
      impact:
        "Frames your request as an inconvenience — invites the recruiter to also see it that way.",
    },
    {
      phrase: "I know I'm probably asking too much",
      type: "Self-undervaluing",
      impact:
        "Pre-emptively concedes the ask is unreasonable before they've had a chance to evaluate it.",
    },
    {
      phrase: "Sorry to be a bother!",
      type: "Apologizing",
      impact:
        "Apologizing for advocating for yourself sets a tone of guilt around fair negotiation.",
    },
  ],
  rewrite: `Hi Sarah,

Thank you for the offer — I'm excited about the role and the team at Northwind.

Before I finalize, I'd like to discuss two adjustments. Based on market data for this role in NYC and the relocation involved, I'd like to align on a base of $65,000 and a written relocation stipend of $4,000. Both are within industry norms for the work scope outlined.

Happy to hop on a quick call to walk through the rationale. When works best for you this week?

Best,
Maya`,
  rewriteInsight:
    "Same person, same ask — but the language now signals you've done the math, you know the market, and you're inviting alignment, not asking for permission.",
};

export function ConfidenceGap() {
  const [draft, setDraft] = useState(SAMPLE_NEGOTIATION_DRAFT);
  const [result, setResult] = useState<ConfidenceResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [tone, setTone] = useState<"confident" | "friendly" | "assertive">(
    "confident",
  );
  const [copied, setCopied] = useState(false);

  async function handleAnalyze() {
    setLoading(true);
    try {
      const res = await fetch("/api/confidence", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ draft, tone }),
      });
      if (res.ok) {
        const data = await res.json();
        setResult(data);
      } else {
        setResult(SAMPLE_RESULT);
      }
    } catch {
      setResult(SAMPLE_RESULT);
    } finally {
      setLoading(false);
    }
  }

  function copyRewrite() {
    if (!result) return;
    navigator.clipboard.writeText(result.rewrite);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] p-8 md:p-12">
      <div className="absolute -right-32 top-0 h-72 w-72 rounded-full bg-[#f472b6]/8 blur-3xl pointer-events-none" />

      <div className="relative">
        <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#f472b6]">
          <Heart className="h-3 w-3" /> Confidence Gap AI
        </div>
        <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          Sound like{" "}
          <span className="text-gradient-accent">
            who you actually are.
          </span>
        </h2>
        <p className="mt-3 max-w-xl text-muted">
          Paste any draft — a counter-offer, a recruiter reply, a salary
          discussion. We'll find the hedging and rewrite it with quiet
          authority.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* Input */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <label className="text-sm font-medium">Your draft</label>
              <ToneToggle tone={tone} setTone={setTone} />
            </div>
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={10}
              className="w-full resize-none rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 text-sm leading-relaxed focus:border-[#f472b6]/40 focus:outline-none focus:ring-2 focus:ring-[#f472b6]/20"
            />
            <Button
              onClick={handleAnalyze}
              disabled={!draft.trim() || loading}
              className="mt-4"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Analyzing tone…
                </>
              ) : (
                <>
                  <Wand2 className="h-4 w-4" />
                  Analyze & rewrite
                </>
              )}
            </Button>
          </div>

          {/* Result */}
          <div className="relative min-h-[300px]">
            <AnimatePresence mode="wait">
              {!result && !loading && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex h-full min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/[0.08] text-center"
                >
                  <Mic className="mb-3 h-8 w-8 text-muted" />
                  <p className="max-w-xs text-sm text-muted">
                    Your confidence score and rewrite will appear here.
                  </p>
                </motion.div>
              )}

              {loading && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex h-full min-h-[300px] flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.02] text-center"
                >
                  <div className="space-y-2">
                    <div className="h-3 w-32 animate-shimmer rounded bg-white/[0.06]" />
                    <div className="h-3 w-48 animate-shimmer rounded bg-white/[0.06]" />
                    <div className="h-3 w-40 animate-shimmer rounded bg-white/[0.06]" />
                  </div>
                </motion.div>
              )}

              {result && !loading && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-2 gap-3">
                    <ScoreCard
                      label="Confidence Score"
                      value={result.confidenceScore}
                    />
                    <ScoreCard
                      label="Negotiation Strength"
                      value={result.negotiationStrength}
                    />
                  </div>

                  <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
                    <div className="text-xs uppercase tracking-wider text-muted">
                      Detected
                    </div>
                    <div className="mt-3 space-y-3">
                      {result.issues.slice(0, 3).map((issue) => (
                        <div
                          key={issue.phrase}
                          className="rounded-lg border border-[#fb7185]/15 bg-[#fb7185]/[0.04] p-3"
                        >
                          <div className="flex items-center gap-2">
                            <Badge tone="danger">{issue.type}</Badge>
                          </div>
                          <div className="mt-2 text-sm italic text-white/80">
                            "{issue.phrase}"
                          </div>
                          <div className="mt-1.5 text-xs text-muted">
                            {issue.impact}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#5eead4]/20 bg-[#5eead4]/[0.04] p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#5eead4]">
                        <ArrowRight className="h-3 w-3" />
                        Confident rewrite
                      </div>
                      <button
                        onClick={copyRewrite}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-muted transition-colors hover:text-white"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3 w-3" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" /> Copy
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-relaxed text-white/90">
                      {result.rewrite}
                    </pre>
                    <p className="mt-4 border-t border-white/[0.06] pt-3 text-xs leading-relaxed text-muted">
                      {result.rewriteInsight}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function ToneToggle({
  tone,
  setTone,
}: {
  tone: "confident" | "friendly" | "assertive";
  setTone: (t: "confident" | "friendly" | "assertive") => void;
}) {
  const tones = [
    { id: "confident" as const, label: "Confident" },
    { id: "friendly" as const, label: "Friendly" },
    { id: "assertive" as const, label: "Assertive" },
  ];
  return (
    <div className="inline-flex rounded-full border border-white/[0.08] bg-white/[0.02] p-0.5">
      {tones.map((t) => (
        <button
          key={t.id}
          onClick={() => setTone(t.id)}
          className={`relative rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
            tone === t.id ? "text-black" : "text-muted hover:text-white"
          }`}
        >
          {tone === t.id && (
            <motion.div
              layoutId="tone-pill"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute inset-0 rounded-full bg-white"
            />
          )}
          <span className="relative">{t.label}</span>
        </button>
      ))}
    </div>
  );
}

function ScoreCard({ label, value }: { label: string; value: number }) {
  const color =
    value >= 70
      ? "text-[#5eead4]"
      : value >= 40
      ? "text-[#fbbf24]"
      : "text-[#fb7185]";

  return (
    <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
      <div className="text-[10px] uppercase tracking-wider text-muted">
        {label}
      </div>
      <div className={`mt-2 text-3xl font-semibold ${color}`}>{value}</div>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/[0.06]">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className={`h-full rounded-full ${
            value >= 70
              ? "bg-gradient-to-r from-[#5eead4] to-[#22d3ee]"
              : value >= 40
              ? "bg-gradient-to-r from-[#fbbf24] to-[#fb923c]"
              : "bg-gradient-to-r from-[#fb7185] to-[#f43f5e]"
          }`}
        />
      </div>
    </div>
  );
}
