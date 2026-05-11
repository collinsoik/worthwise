"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, MessageCircle, Sparkles, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { WorthIndexResult } from "@/lib/sample-data";
import { formatCurrency } from "@/lib/utils";

type Message = {
  role: "user" | "recruiter";
  content: string;
};

const STARTER_MESSAGES: Message[] = [
  {
    role: "recruiter",
    content:
      "Hi Maya! Sarah here from Northwind. So happy you're considering us. Have you had a chance to review the offer? Let me know if anything's blocking a quick yes.",
  },
];

export function NegotiationCopilot({
  data,
}: {
  data: WorthIndexResult["negotiation"];
}) {
  const [messages, setMessages] = useState<Message[]>(STARTER_MESSAGES);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  async function send() {
    if (!input.trim()) return;
    const userMsg: Message = { role: "user", content: input };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/copilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg],
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setMessages((m) => [
          ...m,
          { role: "recruiter", content: data.reply },
        ]);
      } else {
        setMessages((m) => [
          ...m,
          {
            role: "recruiter",
            content:
              "Thanks for being direct — let me see what flexibility I have on base and the relocation piece. Do you have a competing offer or specific market data I should bring to the comp team?",
          },
        ]);
      }
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: "recruiter",
          content:
            "I appreciate that — let me check with the comp team and circle back.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] p-8 md:p-12">
      <div className="absolute -left-32 top-0 h-72 w-72 rounded-full bg-[#22d3ee]/8 blur-3xl pointer-events-none" />

      <div className="relative">
        <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#22d3ee]">
          <MessageCircle className="h-3 w-3" /> Negotiation Copilot
        </div>
        <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          Practice the conversation{" "}
          <span className="text-gradient-accent">before it matters.</span>
        </h2>

        <div className="mt-8 grid gap-6 lg:grid-cols-[2fr_3fr]">
          {/* Strategy panel */}
          <div className="space-y-4">
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
              <div className="text-xs uppercase tracking-wider text-muted">
                Suggested ask range
              </div>
              <div className="mt-2 flex items-baseline gap-2 text-2xl font-semibold">
                <span className="text-gradient-accent">
                  {formatCurrency(data.askRange.low)}
                </span>
                <span className="text-muted">–</span>
                <span className="text-gradient-accent">
                  {formatCurrency(data.askRange.high)}
                </span>
              </div>
              <div className="mt-3 text-xs text-muted">
                Anchored to market data and your specific leverage points
                below.
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
              <div className="text-xs uppercase tracking-wider text-muted">
                Your leverage
              </div>
              <ul className="mt-3 space-y-2">
                {data.leverPoints.map((p, i) => (
                  <motion.li
                    key={p}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-start gap-2 text-sm"
                  >
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#d4b4ff]" />
                    <span className="text-white/85">{p}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#5eead4]/15 bg-[#5eead4]/[0.04] p-5">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#5eead4]">
                Confidence boost
              </div>
              <p className="mt-2 text-sm leading-relaxed text-white/85">
                Negotiating is part of the offer. Most recruiters expect it.
                You're not being difficult — you're showing them you've done
                the work.
              </p>
            </div>
          </div>

          {/* Chat */}
          <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.02] to-black/40">
            <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#d4b4ff] to-[#7a5cff] text-xs font-semibold text-black">
                  S
                </div>
                <div>
                  <div className="text-sm font-medium">Sarah · Recruiter</div>
                  <div className="text-[11px] text-muted">
                    AI Roleplay · Practice mode
                  </div>
                </div>
              </div>
              <Badge tone="accent">Live</Badge>
            </div>

            <div
              ref={scrollRef}
              className="h-[400px] overflow-y-auto px-5 py-4"
            >
              <AnimatePresence initial={false}>
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`mb-3 flex ${
                      msg.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                        msg.role === "user"
                          ? "bg-gradient-to-br from-[#b89dff] to-[#7a5cff] text-black"
                          : "border border-white/[0.06] bg-white/[0.04] text-white/90"
                      }`}
                    >
                      {msg.content}
                    </div>
                  </motion.div>
                ))}
                {loading && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mb-3 flex justify-start"
                  >
                    <div className="flex items-center gap-1 rounded-2xl border border-white/[0.06] bg-white/[0.04] px-4 py-3">
                      <Dot delay={0} />
                      <Dot delay={0.15} />
                      <Dot delay={0.3} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="border-t border-white/[0.06] p-3">
              <div className="flex items-end gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] p-2">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      send();
                    }
                  }}
                  placeholder="Try: 'Thanks Sarah — could we discuss adjusting the base to $65K?'"
                  rows={1}
                  className="flex-1 resize-none bg-transparent px-2 py-1.5 text-sm focus:outline-none"
                />
                <button
                  onClick={send}
                  disabled={!input.trim() || loading}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-black transition-opacity hover:opacity-90 disabled:opacity-30"
                >
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Dot({ delay }: { delay: number }) {
  return (
    <motion.div
      animate={{ y: [0, -4, 0] }}
      transition={{
        duration: 0.8,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
      className="h-1.5 w-1.5 rounded-full bg-muted"
    />
  );
}
