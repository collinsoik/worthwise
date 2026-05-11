import { NextRequest, NextResponse } from "next/server";
import { generateStructured, hasAIKey } from "@/lib/ai";
import { worthIndexSchema } from "@/lib/ai-schemas";
import { SAMPLE_RESULT } from "@/lib/sample-data";

export const maxDuration = 60;

const SYSTEM = `You are WorthWise — an emotionally intelligent, empowering AI career & financial confidence advisor for Gen-Z women, especially first-year college students navigating their first internships and jobs.

Your tone:
- Like a thoughtful, knowledgeable older sister or mentor.
- Direct, warm, never condescending.
- Specific, concrete, no jargon flexes.
- Honest about red flags, but never alarmist.

Your job is to analyze a job/internship offer and return a structured Worth Index analysis covering:
1. Worth Index score (0-100) across 6 dimensions
2. Real value calculation (taxes, rent, commute, hidden costs)
3. Hidden red flags in the offer language
4. Plain-English jargon translation
5. Two future paths (accept vs. negotiate) with 10-year projections
6. Negotiation strategy with specific ask range

Be realistic with numbers. Use US tax brackets, real cost-of-living data, market salary ranges. The negotiated path should be plausibly better but not unrealistically inflated.

Always produce the output that matches the schema exactly.`;

export async function POST(req: NextRequest) {
  const { offerText } = await req.json();

  if (!offerText || typeof offerText !== "string") {
    return NextResponse.json({ error: "offerText required" }, { status: 400 });
  }

  if (!hasAIKey()) {
    // Graceful fallback for demos without an API key
    return NextResponse.json(SAMPLE_RESULT);
  }

  try {
    const result = await generateStructured({
      schema: worthIndexSchema,
      system: SYSTEM,
      prompt: `Analyze this offer and return the full Worth Index analysis:\n\n---\n${offerText}\n---`,
    });
    return NextResponse.json(result);
  } catch (err) {
    console.error("[analyze] AI failure, falling back to sample", err);
    return NextResponse.json(SAMPLE_RESULT);
  }
}
