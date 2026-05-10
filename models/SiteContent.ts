import { model, models, Schema, type InferSchemaType, type Model } from "mongoose";

const marketMetricSchema = new Schema(
  {
    label: { type: String, required: true },
    value: { type: String, required: true },
    delta: { type: String, required: true },
    context: { type: String, required: true },
  },
  { _id: false },
);

const categorySchema = new Schema(
  {
    slug: { type: String, required: true },
    name: { type: String, required: true },
    focus: { type: String, required: true },
    description: { type: String, required: true },
    premiumTrend: { type: String, required: true },
    lossPressure: { type: String, required: true },
    headline: { type: String, required: true },
  },
  { _id: false },
);

const companyProfileSchema = new Schema(
  {
    slug: { type: String, required: true },
    name: { type: String, required: true },
    segment: { type: String, required: true },
    headquarters: { type: String, required: true },
    renewalRetention: { type: String, required: true },
    appetite: { type: String, required: true },
    note: { type: String, required: true },
    focusAreas: [{ type: String, required: true }],
  },
  { _id: false },
);

const newsItemSchema = new Schema(
  {
    slug: { type: String, required: true },
    title: { type: String, required: true },
    category: { type: String, required: true },
    source: { type: String, required: true },
    publishedAt: { type: String, required: true },
    summary: { type: String, required: true },
    priority: { type: String, enum: ["High", "Medium"], required: true },
    readTime: { type: Number, required: true },
  },
  { _id: false },
);

const trendSignalSchema = new Schema(
  {
    title: { type: String, required: true },
    signal: { type: String, required: true },
    impact: { type: String, required: true },
    timeframe: { type: String, required: true },
    takeaways: [{ type: String, required: true }],
  },
  { _id: false },
);

const insightBriefSchema = new Schema(
  {
    title: { type: String, required: true },
    analyst: { type: String, required: true },
    theme: { type: String, required: true },
    summary: { type: String, required: true },
    recommendedActions: [{ type: String, required: true }],
  },
  { _id: false },
);

const chartSeriesSchema = new Schema(
  {
    labels: [{ type: String, required: true }],
    values: [{ type: Number, required: true }],
  },
  { _id: false },
);

const portfolioMixSchema = new Schema(
  {
    label: { type: String, required: true },
    value: { type: Number, required: true },
    color: { type: String, required: true },
  },
  { _id: false },
);

const geographicHotspotSchema = new Schema(
  {
    region: { type: String, required: true },
    score: { type: String, required: true },
    trend: { type: String, required: true },
  },
  { _id: false },
);

const siteContentSchema = new Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      default: "default",
    },
    marketMetrics: [marketMetricSchema],
    categories: [categorySchema],
    companies: [companyProfileSchema],
    newsItems: [newsItemSchema],
    trendSignals: [trendSignalSchema],
    insightBriefs: [insightBriefSchema],
    rateChangeByLine: { type: chartSeriesSchema, required: true },
    quarterlyClaimSeverity: { type: chartSeriesSchema, required: true },
    portfolioMix: [portfolioMixSchema],
    geographicHotspots: [geographicHotspotSchema],
    operatingChecklist: [{ type: String, required: true }],
  },
  {
    timestamps: true,
  },
);

export type SiteContentDocument = InferSchemaType<typeof siteContentSchema>;

const SiteContentModel =
  (models.SiteContent as Model<SiteContentDocument> | undefined) ??
  model<SiteContentDocument>("SiteContent", siteContentSchema);

export default SiteContentModel;