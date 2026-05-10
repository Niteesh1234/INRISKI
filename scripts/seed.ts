import { connectToDatabase } from "../lib/mongodb";
import { defaultSiteContent } from "../lib/site-data";
import SiteContentModel from "../models/SiteContent";

type SeedItem = Record<string, unknown>;

async function replaceCollection(
  db: NonNullable<Awaited<ReturnType<typeof connectToDatabase>>["connection"]["db"]>,
  collectionName: string,
  items: SeedItem[],
) {
  const collection = db.collection(collectionName);
  await collection.deleteMany({});

  if (items.length > 0) {
    await collection.insertMany(
      items.map((item, index) => ({
        ...item,
        sortOrder: index,
      })),
    );
  }
}

async function seed() {
  const connection = await connectToDatabase();
  const db = connection.connection.db;

  if (!db) {
    throw new Error("MongoDB connection did not expose a database handle.");
  }

  await SiteContentModel.findOneAndUpdate(
    { slug: "default" },
    {
      slug: "default",
      ...defaultSiteContent,
    },
    {
      upsert: true,
      returnDocument: "after",
      setDefaultsOnInsert: true,
    },
  );

  await replaceCollection(db, "market_metrics", defaultSiteContent.marketMetrics);
  await replaceCollection(db, "categories", defaultSiteContent.categories);
  await replaceCollection(db, "companies", defaultSiteContent.companies);
  await replaceCollection(db, "news_items", defaultSiteContent.newsItems);
  await replaceCollection(db, "trend_signals", defaultSiteContent.trendSignals);
  await replaceCollection(db, "insight_briefs", defaultSiteContent.insightBriefs);
  await replaceCollection(db, "portfolio_mix", defaultSiteContent.portfolioMix);
  await replaceCollection(
    db,
    "geographic_hotspots",
    defaultSiteContent.geographicHotspots,
  );
  await replaceCollection(
    db,
    "operating_checklist",
    defaultSiteContent.operatingChecklist.map((value) => ({ value })),
  );
  await replaceCollection(db, "chart_series", [
    {
      key: "rateChangeByLine",
      ...defaultSiteContent.rateChangeByLine,
    },
    {
      key: "quarterlyClaimSeverity",
      ...defaultSiteContent.quarterlyClaimSeverity,
    },
  ]);

  console.log("InRiski database and content collections seeded successfully.");
}

seed()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Failed to seed InRiski content.");
    console.error(error);
    process.exit(1);
  });