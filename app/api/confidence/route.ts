import { NextRequest, NextResponse } from "next/server";
import { generateStructured, hasAIKey } from "@/lib/ai";
import { confidenceSchema } from "@/lib/ai-schemas";

export const maxDuration = 30;

const SYSTEM = `You are WorthWise's Confidence Gap AI.

You analyze women's professional drafts (counter-offers, recruiter replies, salary discussions) for:
- Hedging language: "just", "maybe", "wondering", "if it's not too much trouble"
- Minimizing: "a little bit", "tiny ask", "small thing"
- Self-undervaluing: "I'm probably asking too much"
- Apologizing for advocating for themselves

You return:
1. A Confidence Score (0-100, higher = more confident language)
2. A Negotiation Strength score (0-100, how persuasive)
3. The specific problem phrases pulled from their text
4. A complete rewrite that keeps their voice and warmth but removes weakening language
5. A short reflection on what changed and why it works

Tone: like a mentor who believes in them. Never shaming. The rewrite should sound like the user, but better — confident, not aggressive.`;

const SAMPLE_FALLBACK = {
  confidenceScore: 36,
  negotiationStrength: 30,
  issues: [
    {
      phrase: "I was just wondering if maybe",
      type: "Hedging" as const,
      impact:
        "Stacked qualifiers ('just', 'wondering', 'maybe') signal you don't believe you deserve the ask.",
    },
    {
      phrase: "if it's not too much trouble",
      type: "Minimizing" as const,
      impact:
        "Frames your request as an inconvenience — invites the recruiter to see it that way too.",
    },
    {
      phrase: "Sorry to be a bother",
      type: "Apologizing" as const,
      impact:
        "Apologizing for advocating for yourself sets a tone of guilt around fair negotiation.",
    },
  ],
  rewrite: `Hi Sarah,

Thank you for the offer — I'm excited about the role.

Before I finalize, I'd like to discuss two adjustments. Based on market data for this role and the relocation involved, I'd like to align on a base of $65,000 and a written relocation stipend of $4,000.

Happy to hop on a quick call. When works best for you this week?

Best`,
  rewriteInsight:
    "Same person, same ask — but the language now signals you've done the math and you're inviting alignment, not asking for permission.",
};

export async function POST(req: NextRequest) {
  const { draft, tone } = await req.json();
  if (!draft || typeof draft !== "string") {
    return NextResponse.json({ error: "draft required" }, { status: 400 });
  }

  if (!hasAIKey()) {
    return NextResponse.json(SAMPLE_FALLBACK);
  }

  try {
    const result = await generateStructured({
      schema: confidenceSchema,
      system: SYSTEM,
      prompt: `Tone preference for the rewrite: ${tone ?? "confident"}.

Analyze this draft:

---
${draft}
---`,
    });
    return NextResponse.json(result);
  } catch (err) {
    console.error("[confidence] AI failure, falling back", err);
    return NextResponse.json(SAMPLE_FALLBACK);
  }
}
