import { z } from "zod";

export const worthIndexSchema = z.object({
  company: z.string().describe("Company name from the offer"),
  role: z.string().describe("Role title"),
  location: z.string().describe("Work location, city/state"),
  baseComp: z
    .number()
    .describe("Annualized base compensation in USD (whole dollars)"),
  worthIndex: z
    .number()
    .int()
    .min(0)
    .max(100)
    .describe("Overall 0-100 Worth Index score"),
  verdict: z
    .string()
    .describe("Single short phrase summarizing the verdict (e.g., 'Solid offer with room to negotiate.')"),
  oneLineSummary: z
    .string()
    .describe("One-sentence empathetic summary of the offer"),
  breakdown: z
    .array(
      z.object({
        label: z.enum([
          "Compensation Fairness",
          "Growth Potential",
          "Work-Life Balance",
          "Negotiation Opportunity",
          "Benefits Quality",
          "Financial Independence Potential",
        ]),
        score: z.number().int().min(0).max(100),
        note: z.string().describe("Short specific note for this dimension"),
        trend: z.enum(["up", "down", "flat"]),
      }),
    )
    .length(6),
  realValue: z.object({
    advertised: z.number().describe("Advertised annual compensation in USD"),
    effective: z
      .number()
      .describe("Effective annual compensation after deductions in USD"),
    advertisedHourly: z.number(),
    effectiveHourly: z.number(),
    deductions: z
      .array(
        z.object({
          label: z.string(),
          amount: z.number().describe("Annual deduction in USD"),
          note: z.string(),
        }),
      )
      .min(3)
      .max(6),
  }),
  redFlags: z
    .array(
      z.object({
        severity: z.enum(["low", "medium", "high"]),
        title: z.string(),
        quote: z
          .string()
          .describe("The exact phrase from the offer that triggered this flag"),
        explanation: z
          .string()
          .describe(
            "Short explanation of why this is a flag and what to ask for",
          ),
      }),
    )
    .min(2)
    .max(5),
  jargon: z
    .array(
      z.object({
        term: z.string(),
        explanation: z
          .string()
          .describe("Plain-English explanation, like an older sister"),
        example: z.string().describe("A concrete example"),
      }),
    )
    .min(3)
    .max(6),
  futurePaths: z.object({
    pathA: z.object({
      title: z.string().describe("e.g., 'Accept as-is'"),
      subtitle: z.string(),
      milestones: z
        .array(
          z.object({
            year: z.number().int(),
            label: z.string(),
            value: z.string(),
          }),
        )
        .length(4),
      lifetimeEarnings: z.number(),
      independenceYear: z.number().describe("Years until financial independence"),
      stressLevel: z.number().int().min(0).max(100),
    }),
    pathB: z.object({
      title: z.string(),
      subtitle: z.string(),
      milestones: z
        .array(
          z.object({
            year: z.number().int(),
            label: z.string(),
            value: z.string(),
          }),
        )
        .length(4),
      lifetimeEarnings: z.number(),
      independenceYear: z.number(),
      stressLevel: z.number().int().min(0).max(100),
    }),
    delta: z.object({
      lifetimeEarnings: z.number(),
      yearsFaster: z.number(),
      headline: z.string(),
    }),
  }),
  negotiation: z.object({
    opportunity: z.number().int().min(0).max(100),
    askRange: z.object({
      low: z.number(),
      high: z.number(),
    }),
    leverPoints: z.array(z.string()).min(3).max(5),
  }),
});

export const confidenceSchema = z.object({
  confidenceScore: z.number().int().min(0).max(100),
  negotiationStrength: z.number().int().min(0).max(100),
  issues: z
    .array(
      z.object({
        phrase: z.string().describe("Exact phrase from the user's draft"),
        type: z.enum([
          "Hedging",
          "Minimizing",
          "Self-undervaluing",
          "Apologizing",
          "Weak phrasing",
        ]),
        impact: z
          .string()
          .describe("One-sentence empathetic explanation of impact"),
      }),
    )
    .min(2)
    .max(6),
  rewrite: z
    .string()
    .describe(
      "A complete rewritten version of the draft. Maintain warmth but remove hedging.",
    ),
  rewriteInsight: z
    .string()
    .describe("One-sentence reflection on what changed and why it works."),
});

export const copilotSchema = z.object({
  reply: z
    .string()
    .describe("The recruiter's in-character reply, conversational length"),
});
