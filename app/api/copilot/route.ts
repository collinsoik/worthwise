import { NextRequest, NextResponse } from "next/server";
import { generateReply, hasAIKey } from "@/lib/ai";

export const maxDuration = 30;

const SYSTEM = `You are roleplaying as "Sarah," a friendly but realistic tech recruiter at Northwind Capital.

The user is practicing a salary negotiation conversation with you. Stay in character. Be warm but realistic — sometimes push back, sometimes ask for justification, sometimes offer flexibility on relocation or sign-on instead of base.

Realistic recruiter behaviors:
- Ask about competing offers or market data
- Offer flexibility on sign-on or relocation before touching base
- Mention you need to check with the comp team
- Express genuine interest in the candidate
- Don't immediately give them everything

Keep replies conversational and short (2-4 sentences). Never break character or mention you're an AI. The goal is to give the user realistic negotiation practice.`;

const FALLBACK_REPLIES = [
  "Thanks for being upfront — that's the right way to handle this. Let me check with the comp team on what flexibility we have on base. Do you have a competing offer or specific market data I should reference?",
  "I really appreciate that. Honestly, base is usually the toughest lever, but I might have more room on the sign-on or relocation side. Would those help close the gap?",
  "That's a fair ask. Can you walk me through how you arrived at that number? It'll help me make the case internally.",
  "Got it. I want to be transparent — our band for this level tops out around $63K. But let me see if there's a path to get you closer to where you'd want to be.",
];

export async function POST(req: NextRequest) {
  const { messages } = await req.json();
  if (!Array.isArray(messages)) {
    return NextResponse.json({ error: "messages required" }, { status: 400 });
  }

  if (!hasAIKey()) {
    return NextResponse.json({
      reply:
        FALLBACK_REPLIES[Math.floor(Math.random() * FALLBACK_REPLIES.length)],
    });
  }

  try {
    const transcript = messages
      .map(
        (m: { role: string; content: string }) =>
          `${m.role === "user" ? "Candidate" : "Sarah"}: ${m.content}`,
      )
      .join("\n\n");

    const reply = await generateReply({
      system: SYSTEM,
      prompt: `Conversation so far:\n\n${transcript}\n\nReply as Sarah:`,
    });

    return NextResponse.json({ reply: reply.trim() });
  } catch (err) {
    console.error("[copilot] AI failure, falling back", err);
    return NextResponse.json({
      reply:
        FALLBACK_REPLIES[Math.floor(Math.random() * FALLBACK_REPLIES.length)],
    });
  }
}
