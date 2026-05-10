import { cache } from "react";
import type { WithId } from "mongodb";
import { connectToDatabase, isMongoConfigured } from "@/lib/mongodb";
import type {
  Category,
  ChartSeries,
  CompanyProfile,
  GeographicHotspot,
  InsightBrief,
  MarketMetric,
  NewsItem,
  PortfolioMixItem,
  SiteContentPayload,
  TrendSignal,
} from "@/lib/site-data";

export type SiteContentStatus = "ready" | "unconfigured" | "empty";

export type SiteContentResult = {
  status: SiteContentStatus;
  data: SiteContentPayload | null;
};

type StoredDocument<T> = T & {
  _id?: unknown;
  sortOrder?: number;
};

type StoredChartSeries = ChartSeries & {
  key: "rateChangeByLine" | "quarterlyClaimSeverity";
  _id?: unknown;
};

function stripStorageFields<T>({
  _id,
  sortOrder,
  ...item
}: WithId<StoredDocument<T>>): T {
  void _id;
  void sortOrder;
  return item as T;
}

async function readSortedCollection<T>(
  db: NonNullable<Awaited<ReturnType<typeof connectToDatabase>>["connection"]["db"]>,
  collectionName: string,
) {
  const records = await db
    .collection<StoredDocument<T>>(collectionName)
    .find({})
    .sort({ sortOrder: 1 })
    .toArray();

  return records.map(stripStorageFields<T>);
}

export const getSiteContent = cache(async (): Promise<SiteContentResult> => {
  if (!isMongoConfigured()) {
    return { status: "unconfigured", data: null };
  }

  const connection = await connectToDatabase();
  const db = connection.connection.db;

  if (!db) {
    return { status: "empty", data: null };
  }

  const [
    marketMetrics,
    categories,
    companies,
    newsItems,
    trendSignals,
    insightBriefs,
    chartSeries,
    portfolioMix,
    geographicHotspots,
    operatingChecklistItems,
  ] = await Promise.all([
    readSortedCollection<MarketMetric>(db, "market_metrics"),
    readSortedCollection<Category>(db, "categories"),
    readSortedCollection<CompanyProfile>(db, "companies"),
    readSortedCollection<NewsItem>(db, "news_items"),
    readSortedCollection<TrendSignal>(db, "trend_signals"),
    readSortedCollection<InsightBrief>(db, "insight_briefs"),
    db.collection<StoredChartSeries>("chart_series").find({}).toArray(),
    readSortedCollection<PortfolioMixItem>(db, "portfolio_mix"),
    readSortedCollection<GeographicHotspot>(db, "geographic_hotspots"),
    readSortedCollection<{ value: string }>(db, "operating_checklist"),
  ]);

  const rateChangeByLine = chartSeries.find(
    (series) => series.key === "rateChangeByLine",
  );
  const quarterlyClaimSeverity = chartSeries.find(
    (series) => series.key === "quarterlyClaimSeverity",
  );

  if (
    marketMetrics.length === 0 ||
    categories.length === 0 ||
    companies.length === 0 ||
    newsItems.length === 0 ||
    trendSignals.length === 0 ||
    insightBriefs.length === 0 ||
    !rateChangeByLine ||
    !quarterlyClaimSeverity ||
    portfolioMix.length === 0 ||
    geographicHotspots.length === 0 ||
    operatingChecklistItems.length === 0
  ) {
    return { status: "empty", data: null };
  }

  return {
    status: "ready",
    data: {
      marketMetrics,
      categories,
      companies,
      newsItems,
      trendSignals,
      insightBriefs,
      rateChangeByLine: {
        labels: rateChangeByLine.labels,
        values: rateChangeByLine.values,
      },
      quarterlyClaimSeverity: {
        labels: quarterlyClaimSeverity.labels,
        values: quarterlyClaimSeverity.values,
      },
      portfolioMix,
      geographicHotspots,
      operatingChecklist: operatingChecklistItems.map((item) => item.value),
    },
  };
});