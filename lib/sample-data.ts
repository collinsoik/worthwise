// Realistic mock analysis data used when no API key is configured.
// Designed to feel authentic and demo-worthy.

export type WorthIndexResult = {
  company: string;
  role: string;
  location: string;
  baseComp: number;
  worthIndex: number;
  verdict: string;
  oneLineSummary: string;
  breakdown: {
    label: string;
    score: number;
    note: string;
    trend: "up" | "down" | "flat";
  }[];
  realValue: {
    advertised: number;
    effective: number;
    advertisedHourly: number;
    effectiveHourly: number;
    deductions: { label: string; amount: number; note: string }[];
  };
  redFlags: {
    severity: "low" | "medium" | "high";
    title: string;
    quote: string;
    explanation: string;
  }[];
  jargon: { term: string; explanation: string; example: string }[];
  futurePaths: {
    pathA: {
      title: string;
      subtitle: string;
      milestones: { year: number; label: string; value: string }[];
      lifetimeEarnings: number;
      independenceYear: number;
      stressLevel: number;
    };
    pathB: {
      title: string;
      subtitle: string;
      milestones: { year: number; label: string; value: string }[];
      lifetimeEarnings: number;
      independenceYear: number;
      stressLevel: number;
    };
    delta: {
      lifetimeEarnings: number;
      yearsFaster: number;
      headline: string;
    };
  };
  negotiation: {
    opportunity: number;
    askRange: { low: number; high: number };
    leverPoints: string[];
  };
};

export const SAMPLE_RESULT: WorthIndexResult = {
  company: "Northwind Capital",
  role: "Software Engineering Intern",
  location: "New York, NY",
  baseComp: 58240,
  worthIndex: 74,
  verdict: "Solid offer with room to negotiate.",
  oneLineSummary:
    "Competitive base pay, but commute burden and below-market relocation support drag your real value down ~28%.",
  breakdown: [
    {
      label: "Compensation Fairness",
      score: 78,
      note: "About $4–7K below NYC market median for this role.",
      trend: "up",
    },
    {
      label: "Growth Potential",
      score: 82,
      note: "Structured mentorship and clear conversion pathway to FT.",
      trend: "up",
    },
    {
      label: "Work-Life Balance",
      score: 62,
      note: "Phrases like 'fast-paced' and weekend on-call suggest stretch hours.",
      trend: "down",
    },
    {
      label: "Negotiation Opportunity",
      score: 88,
      note: "Strong leverage — sign-on and relocation are commonly flexible here.",
      trend: "up",
    },
    {
      label: "Benefits Quality",
      score: 70,
      note: "Standard healthcare, no 401(k) match for interns.",
      trend: "flat",
    },
    {
      label: "Financial Independence Potential",
      score: 64,
      note: "After NYC rent + taxes, savings rate likely ~12% without negotiation.",
      trend: "flat",
    },
  ],
  realValue: {
    advertised: 58240,
    effective: 41830,
    advertisedHourly: 28,
    effectiveHourly: 20.1,
    deductions: [
      { label: "Federal + state + city taxes", amount: 11200, note: "Estimated effective rate 19.2%" },
      { label: "NYC rent premium", amount: 3200, note: "Above national median, partial-year" },
      { label: "Commute (subway + occasional rideshare)", amount: 720, note: "Avg 50 min each way" },
      { label: "Unpaid overtime risk", amount: 1290, note: "Modeled from culture signals" },
    ],
  },
  redFlags: [
    {
      severity: "medium",
      title: "Vague hours expectations",
      quote: "We work hard and play hard — this is a fast-paced environment.",
      explanation:
        "'Fast-paced' often signals unpaid overtime as an unstated expectation. Ask about typical weekly hours and on-call cadence in writing.",
    },
    {
      severity: "low",
      title: "Many hats language",
      quote: "You'll wear many hats and own end-to-end delivery.",
      explanation:
        "Common in startups, but can mean unclear scope and emotional labor outside your role. Clarify your top 3 deliverables before signing.",
    },
    {
      severity: "high",
      title: "No written relocation commitment",
      quote: "Relocation support discussed on a case-by-case basis.",
      explanation:
        "This is your strongest negotiation lever. Ask for a $2,500–$5,000 relocation stipend in writing — it's industry standard.",
    },
  ],
  jargon: [
    {
      term: "401(k) match",
      explanation:
        "Free money from your employer that gets added to your retirement account when you contribute to yours.",
      example:
        "A '4% match' means if you put in 4% of your paycheck, they add another 4% — that's a 100% return on day one.",
    },
    {
      term: "RSU (Restricted Stock Units)",
      explanation:
        "Company shares given to you over time. They're real compensation, not a bonus — but you only get them if you stay.",
      example:
        "$40K in RSUs over 4 years = roughly $10K per year, taxed as income when they 'vest'.",
    },
    {
      term: "Vesting schedule",
      explanation:
        "The timeline you have to stay to actually keep your stock or 401(k) match.",
      example:
        "A '1-year cliff, 4-year vest' means you get nothing if you leave in year 1, then 25% per year after.",
    },
    {
      term: "Sign-on bonus",
      explanation:
        "A one-time payment to say yes — often clawed back if you leave within 12 months.",
      example:
        "A $10K sign-on with a 1-year clawback means you owe it back if you quit before month 12.",
    },
  ],
  futurePaths: {
    pathA: {
      title: "Accept as-is",
      subtitle: "No negotiation, take the offer at face value.",
      milestones: [
        { year: 0, label: "Start role", value: "$58,240" },
        { year: 2, label: "Standard 4% raise", value: "$63,000" },
        { year: 5, label: "Mid-level transition", value: "$84,000" },
        { year: 10, label: "Senior IC", value: "$132,000" },
      ],
      lifetimeEarnings: 1840000,
      independenceYear: 8.5,
      stressLevel: 72,
    },
    pathB: {
      title: "Negotiate confidently",
      subtitle: "Ask for $7K base + relocation + clearer hours.",
      milestones: [
        { year: 0, label: "Negotiated start", value: "$65,000 + $4K reloc" },
        { year: 2, label: "Strong-performer raise", value: "$73,500" },
        { year: 5, label: "Senior IC", value: "$108,000" },
        { year: 10, label: "Staff-track", value: "$165,000" },
      ],
      lifetimeEarnings: 2050000,
      independenceYear: 6.0,
      stressLevel: 48,
    },
    delta: {
      lifetimeEarnings: 210000,
      yearsFaster: 2.5,
      headline:
        "Negotiating successfully could grow lifetime earnings by ~$210,000 and pull your financial independence forward by 2.5 years.",
    },
  },
  negotiation: {
    opportunity: 88,
    askRange: { low: 62000, high: 68000 },
    leverPoints: [
      "Competing offer or strong alternative",
      "Specialized skill in their stack",
      "Relocation cost burden",
      "Industry-standard sign-on bonus expectations",
    ],
  },
};

export const SAMPLE_OFFER_TEXT = `Dear Maya,

We are thrilled to extend an offer for the Software Engineering Intern role at Northwind Capital based in our New York office.

Compensation: $28.00 per hour (approx. $58,240 annualized) for the 16-week program.
Schedule: Full-time; this is a fast-paced environment and you'll wear many hats. Some weekend on-call rotation is expected.
Benefits: Eligible for health coverage after 30 days. 401(k) available — no employer match for interns.
Sign-on: $2,500 sign-on bonus, payable in your first paycheck. Subject to 12-month clawback.
Relocation: Relocation support discussed on a case-by-case basis.

We need a response within 5 business days.

Sincerely,
Talent Team`;

export const SAMPLE_NEGOTIATION_DRAFT = `Hi Sarah,

I was just wondering if maybe there was any chance you could potentially consider, if it's not too much trouble, increasing the base a little bit? I know I'm probably asking too much and I totally understand if not, but I was sort of hoping the relocation thing could be looked at. Sorry to be a bother!

Thanks so much!!
Maya`;
