import AnalyticsCharts from "@/components/AnalyticsCharts";
import MetricCard from "@/components/MetricCard";
import MongoSetupNotice from "@/components/MongoSetupNotice";
import SectionHeading from "@/components/SectionHeading";
import { getSiteContent } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const { status, data } = await getSiteContent();

  if (!data) {
    return <MongoSetupNotice status={status} title="Analytics needs backend content to render" />;
  }

  return (
    <div className="mx-auto w-full max-w-screen-2xl px-6 py-16 lg:px-8">
      <SectionHeading
        eyebrow="Analytics"
        title="Portfolio dashboard for commercial risk teams"
        description="Use the dashboard to align pricing movement, severity trends, line mix, and regional watchlists before key renewal and portfolio review meetings."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-4">
        {data.marketMetrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </div>

      <div className="mt-10">
        <AnalyticsCharts
          rateChangeByLine={data.rateChangeByLine}
          quarterlyClaimSeverity={data.quarterlyClaimSeverity}
          portfolioMix={data.portfolioMix}
        />
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <article className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Regional hotspots
          </p>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950">
            Exposure zones demanding closer renewal oversight
          </h2>
          <div className="mt-6 grid gap-4">
            {data.geographicHotspots.map((location) => (
              <div
                key={location.region}
                className="rounded-2xl border border-slate-200 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold text-slate-950">
                    {location.region}
                  </h3>
                  <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                    {location.score}
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-600">{location.trend}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-3xl border border-slate-200 bg-slate-950 p-8 text-white shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-300">
            How to use this dashboard
          </p>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-white">
            Suggested workflow for weekly portfolio reviews
          </h2>
          <div className="mt-8 grid gap-4">
            {[
              "Start with line-of-business pricing movement to triage which accounts need structure changes before rate conversations begin.",
              "Compare claim severity direction with account loss stories to determine where retained risk assumptions may need revision.",
              "Use portfolio mix to allocate leadership attention and specialist resources to the busiest advisory lines.",
              "Review geographic hotspots to confirm engineering, catastrophe, and casualty control narratives are updated before market outreach.",
            ].map((step, index) => (
              <div key={step} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-teal-300">
                  Step {index + 1}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-200">{step}</p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}