export type MarketMetric = {
  label: string;
  value: string;
  delta: string;
  context: string;
};

export type Category = {
  slug: string;
  name: string;
  focus: string;
  description: string;
  premiumTrend: string;
  lossPressure: string;
  headline: string;
};

export type CompanyProfile = {
  slug: string;
  name: string;
  segment: string;
  headquarters: string;
  renewalRetention: string;
  appetite: string;
  note: string;
  focusAreas: string[];
};

export type NewsItem = {
  slug: string;
  title: string;
  category: string;
  source: string;
  publishedAt: string;
  summary: string;
  priority: "High" | "Medium";
  readTime: number;
};

export type TrendSignal = {
  title: string;
  signal: string;
  impact: string;
  timeframe: string;
  takeaways: string[];
};

export type InsightBrief = {
  title: string;
  analyst: string;
  theme: string;
  summary: string;
  recommendedActions: string[];
};

export type ChartSeries = {
  labels: string[];
  values: number[];
};

export type PortfolioMixItem = {
  label: string;
  value: number;
  color: string;
};

export type GeographicHotspot = {
  region: string;
  score: string;
  trend: string;
};

export type SiteContentPayload = {
  marketMetrics: MarketMetric[];
  categories: Category[];
  companies: CompanyProfile[];
  newsItems: NewsItem[];
  trendSignals: TrendSignal[];
  insightBriefs: InsightBrief[];
  rateChangeByLine: ChartSeries;
  quarterlyClaimSeverity: ChartSeries;
  portfolioMix: PortfolioMixItem[];
  geographicHotspots: GeographicHotspot[];
  operatingChecklist: string[];
};

export const marketMetrics: MarketMetric[] = [
  {
    label: "Average property rate shift",
    value: "+6.2%",
    delta: "+1.1 pts QoQ",
    context: "Cat-exposed and habitational portfolios continue to see the hardest renewals.",
  },
  {
    label: "Casualty severity momentum",
    value: "+12.4%",
    delta: "+2.3 pts YoY",
    context: "Umbrella and excess placements are absorbing social inflation pressure.",
  },
  {
    label: "Broker submission velocity",
    value: "3.4 days",
    delta: "-0.8 days",
    context: "Clients are requesting earlier analytics packages and renewal triage.",
  },
  {
    label: "Watchlist accounts",
    value: "18",
    delta: "+5 this month",
    context: "Primarily transportation, habitational, and food processing risks.",
  },
];

export const categories: Category[] = [
  {
    slug: "property",
    name: "Property",
    focus: "Wind, wildfire, convective storm, and CAT-driven renewals",
    description:
      "Property buyers are prioritizing attachment strategy, engineering narratives, and layered capacity plans in CAT-impacted regions.",
    premiumTrend: "+8% to +18%",
    lossPressure: "High",
    headline: "Engineering-backed submissions are outperforming generic market approaches.",
  },
  {
    slug: "casualty",
    name: "Casualty",
    focus: "General liability, umbrella, and auto liability pressure",
    description:
      "Carriers are pushing more restrictive attachment points while plaintiffs' bar activity keeps severity elevated across umbrella towers.",
    premiumTrend: "+7% to +14%",
    lossPressure: "Very high",
    headline: "Umbrella layering is now a board-level financing decision for larger accounts.",
  },
  {
    slug: "cyber",
    name: "Cyber",
    focus: "Resilience posture, MFA, vendor concentration, and business interruption",
    description:
      "Cyber pricing remains more rational than prior cycles, but underwriting scrutiny is increasing around backup testing and third-party dependencies.",
    premiumTrend: "Flat to +4%",
    lossPressure: "Moderate",
    headline: "Security controls still create differentiation, especially in manufacturing and healthcare.",
  },
  {
    slug: "executive-risk",
    name: "Executive Risk",
    focus: "D&O, EPLI, fiduciary, and transactional risk capacity",
    description:
      "Public and late-stage private company buyers are navigating a more selective D&O market with heavier governance diligence.",
    premiumTrend: "-3% to +5%",
    lossPressure: "Mixed",
    headline: "Narratives on governance and litigation controls are influencing capacity outcomes.",
  },
];

export const companies: CompanyProfile[] = [
  {
    slug: "northstar-logistics",
    name: "Northstar Logistics Group",
    segment: "Transportation & warehousing",
    headquarters: "Phoenix, AZ",
    renewalRetention: "81%",
    appetite: "Cautious",
    note:
      "Facing excess auto pressure due to fleet growth, but telematics adoption is improving broker positioning.",
    focusAreas: ["Auto liability", "Cargo", "Workers compensation"],
  },
  {
    slug: "harborstone-hospitality",
    name: "Harborstone Hospitality",
    segment: "Hospitality & real estate",
    headquarters: "Dallas, TX",
    renewalRetention: "74%",
    appetite: "Selective",
    note:
      "CAT exposure and older roof schedules are driving increased engineering requirements on property renewals.",
    focusAreas: ["Property CAT", "GL slip/fall", "Liquor liability"],
  },
  {
    slug: "summit-fresh-foods",
    name: "Summit Fresh Foods",
    segment: "Food processing",
    headquarters: "Sacramento, CA",
    renewalRetention: "88%",
    appetite: "Stable",
    note:
      "Strong controls and recent equipment upgrades are supporting improved business interruption narratives.",
    focusAreas: ["Product recall", "Equipment breakdown", "Cyber"],
  },
  {
    slug: "atlas-builders-alliance",
    name: "Atlas Builders Alliance",
    segment: "Construction",
    headquarters: "Denver, CO",
    renewalRetention: "69%",
    appetite: "Tightening",
    note:
      "Project-specific wrap discussions are becoming more frequent as casualty markets retrench on large frame accounts.",
    focusAreas: ["Builder's risk", "Excess casualty", "Surety coordination"],
  },
];

export const newsItems: NewsItem[] = [
  {
    slug: "cat-capacity-reshapes-midyear-renewals",
    title: "CAT capacity repricing reshapes mid-year property renewals for layered buyers",
    category: "Property",
    source: "InRiski Desk",
    publishedAt: "May 8, 2026",
    summary:
      "Domestic markets are narrowing line sizes in convective storm zones, increasing the value of engineering-backed placement strategies.",
    priority: "High",
    readTime: 4,
  },
  {
    slug: "excess-casualty-social-inflation",
    title: "Excess casualty underwriters harden attachment expectations amid jury severity",
    category: "Casualty",
    source: "Market Monitor",
    publishedAt: "May 7, 2026",
    summary:
      "Clients with poor fleet analytics and weak contractual transfer language are seeing greater pushback on tower structure.",
    priority: "High",
    readTime: 5,
  },
  {
    slug: "cyber-controls-drive-differentiation",
    title: "Cyber controls still outperform sector averages in manufacturing placements",
    category: "Cyber",
    source: "InRiski Intelligence",
    publishedAt: "May 6, 2026",
    summary:
      "Backup testing cadence, privileged access controls, and vendor dependency mapping remain the clearest underwriting differentiators.",
    priority: "Medium",
    readTime: 3,
  },
  {
    slug: "hospitality-buyer-engineering",
    title: "Hospitality buyers lean on engineering narratives to preserve layered property competition",
    category: "Property",
    source: "Renewal Wire",
    publishedAt: "May 5, 2026",
    summary:
      "Roof age, water mitigation, and wildfire defensibility details are moving from appendices to lead-story placement materials.",
    priority: "Medium",
    readTime: 6,
  },
  {
    slug: "governance-disclosures-improve-do-outcomes",
    title: "Governance and claims governance disclosures improve executive risk outcomes",
    category: "Executive Risk",
    source: "Boardroom Risk Review",
    publishedAt: "May 3, 2026",
    summary:
      "Late-stage private and sponsor-backed buyers are earning better competition with tighter disclosure controls and litigation playbooks.",
    priority: "Medium",
    readTime: 4,
  },
];

export const trendSignals: TrendSignal[] = [
  {
    title: "Engineering-led underwriting stories are winning more first looks",
    signal:
      "Carriers are using engineering summaries earlier in triage, especially for habitational and food processing schedules.",
    impact: "Higher submission quality is translating into better meeting access and cleaner first indications.",
    timeframe: "Next 30–60 days",
    takeaways: [
      "Move engineering summaries into the first three pages of submission packs.",
      "Quantify mitigation spend and inspection closeout timing.",
      "Pre-answer likely underwriter questions by location cluster.",
    ],
  },
  {
    title: "Casualty towers are being rebuilt around attachment discipline",
    signal:
      "Lead markets are demanding higher attachments, narrower line sizes, and clearer fleet and contract risk controls.",
    impact: "Program design discussions are starting earlier and involving finance leadership more often.",
    timeframe: "Current quarter",
    takeaways: [
      "Stress-test tower alternatives before marketing starts.",
      "Quantify retained loss scenarios for finance and treasury partners.",
      "Flag adverse venue concentration in executive summaries.",
    ],
  },
  {
    title: "Cyber pricing is steadier, but control evidence now decides speed",
    signal:
      "Markets with consistent appetite are rewarding documented controls, not just affirmative questionnaire responses.",
    impact: "Submissions with tested controls are moving faster and attracting broader competition.",
    timeframe: "Ongoing",
    takeaways: [
      "Show evidence of recent backup restoration tests.",
      "Disclose third-party concentration with recovery dependencies.",
      "Include incident response retainer and tabletop cadence.",
    ],
  },
];

export const insightBriefs: InsightBrief[] = [
  {
    title: "Reposition large casualty renewals around capital allocation, not just rate",
    analyst: "Maya Chen",
    theme: "Portfolio strategy",
    summary:
      "The strongest casualty renewals are framing attachment strategy, retained loss appetite, and loss financing options as a combined decision rather than a simple premium negotiation.",
    recommendedActions: [
      "Model attachment options against three-year retained loss volatility.",
      "Highlight venue, contract transfer, and telematics improvement plans.",
      "Prepare board-ready language for capital and budget committees.",
    ],
  },
  {
    title: "Property placements benefit from a location-level mitigation scorecard",
    analyst: "Jordan Patel",
    theme: "Submission quality",
    summary:
      "Carriers are responding better to concise, location-specific mitigation summaries than to broad narratives. That is especially true in wildfire and hail-exposed schedules.",
    recommendedActions: [
      "Create a one-page scorecard for the top 10 exposed locations.",
      "Tie capex projects to timeline, cost, and expected loss impact.",
      "Separate completed controls from in-flight controls to avoid ambiguity.",
    ],
  },
  {
    title: "Operational cyber evidence is becoming the new differentiator",
    analyst: "Sofia Ramirez",
    theme: "Resilience posture",
    summary:
      "Markets are rewarding buyers who can demonstrate tested resilience workflows rather than only listing security controls at a high level.",
    recommendedActions: [
      "Attach evidence of backup restoration and privileged access reviews.",
      "Summarize vendor concentration across critical applications.",
      "Document recent tabletop exercises and response partner readiness.",
    ],
  },
];

export const rateChangeByLine = {
  labels: ["Property", "General Liability", "Auto", "Umbrella", "Cyber", "D&O"],
  values: [11, 7, 13, 16, 2, 1],
};

export const quarterlyClaimSeverity = {
  labels: ["Q2 '25", "Q3 '25", "Q4 '25", "Q1 '26", "Q2 '26"],
  values: [100, 107, 112, 118, 124],
};

export const portfolioMix = [
  { label: "Property", value: 32, color: "#0f766e" },
  { label: "Casualty", value: 28, color: "#0369a1" },
  { label: "Cyber", value: 18, color: "#7c3aed" },
  { label: "Executive Risk", value: 12, color: "#ea580c" },
  { label: "Specialty", value: 10, color: "#475569" },
];

export const geographicHotspots = [
  { region: "Texas Gulf", score: "Critical", trend: "Storm-driven CAT repricing" },
  { region: "California Inland", score: "Elevated", trend: "Wildfire defensibility scrutiny" },
  { region: "Southeast Logistics", score: "Elevated", trend: "Auto liability and cargo theft" },
  { region: "Upper Midwest Manufacturing", score: "Moderate", trend: "Equipment and supplier disruption" },
];

export const operatingChecklist = [
  "Prioritize renewal accounts by volatility, attachment pressure, and board visibility.",
  "Convert engineering, claims, and exposure details into a short executive submission narrative.",
  "Stress-test program structure options before the first market meeting.",
  "Maintain a single watchlist covering CAT, casualty severity, and cyber control gaps.",
];

export const featuredNews = newsItems.slice(0, 3);
export const featuredCompanies = companies.slice(0, 3);

export const defaultSiteContent: SiteContentPayload = {
  marketMetrics,
  categories,
  companies,
  newsItems,
  trendSignals,
  insightBriefs,
  rateChangeByLine,
  quarterlyClaimSeverity,
  portfolioMix,
  geographicHotspots,
  operatingChecklist,
};