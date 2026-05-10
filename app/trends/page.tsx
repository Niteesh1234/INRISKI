import MongoSetupNotice from "@/components/MongoSetupNotice";
import SectionHeading from "@/components/SectionHeading";
import { getSiteContent } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function TrendsPage() {
  const { status, data } = await getSiteContent();

  if (!data) {
    return <MongoSetupNotice status={status} title="Trends need backend content to render" />;
  }

  return (
    <div className="mx-auto w-full max-w-screen-2xl px-6 py-16 lg:px-8">
      <SectionHeading
        eyebrow="Trends"
        title="The directional shifts shaping renewals"
        description="These signals help teams explain why program structure, submission quality, and timing expectations are changing across the market."
      />

      <div className="mt-10 grid gap-6">
        {data.trendSignals.map((trend, index) => (
          <article
            key={trend.title}
            className="grid gap-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm lg:grid-cols-[120px_1fr_0.9fr]"
          >
            <div className="flex items-start gap-3 lg:flex-col">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-lg font-semibold text-white">
                {index + 1}
              </span>
              <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                {trend.timeframe}
              </span>
            </div>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
                {trend.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">{trend.signal}</p>
              <p className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm font-medium text-slate-700">
                {trend.impact}
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Recommended team actions
              </p>
              <ul className="mt-4 space-y-3 text-sm text-slate-700">
                {trend.takeaways.map((takeaway) => (
                  <li key={takeaway} className="flex gap-3">
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-teal-500" />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}