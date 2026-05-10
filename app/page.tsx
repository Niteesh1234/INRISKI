import Link from "next/link";
import MetricCard from "@/components/MetricCard";
import MongoSetupNotice from "@/components/MongoSetupNotice";
import SectionHeading from "@/components/SectionHeading";
import { getSiteContent } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { status, data } = await getSiteContent();

  if (!data) {
    return (
      <MongoSetupNotice
        status={status}
        title="Complete the local backend setup to preview InRiski"
      />
    );
  }

  const featuredNews = data.newsItems.slice(0, 3);
  const featuredCompanies = data.companies.slice(0, 3);

  return (
    <div className="pb-20">
      <section className="hero-bg hero-mesh border-b border-slate-800 text-white">
        <div className="mx-auto grid w-full max-w-screen-2xl gap-10 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-24">
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-300">
                Insurance intelligence platform
              </p>
              <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Complete visibility into commercial risk market movement.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-300">
                InRiski helps brokers, underwriters, and finance teams turn market movement into sharper renewal strategy, cleaner submissions, and better portfolio decisions.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center rounded-full bg-teal-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-teal-400"
              >
                View analytics dashboard
              </Link>
              <Link
                href="/news"
                className="inline-flex items-center justify-center rounded-full border border-slate-600 px-6 py-3 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-white/5"
              >
                Explore market news
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {data.marketMetrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg backdrop-blur"
              >
                <p className="text-sm text-slate-300">{metric.label}</p>
                <p className="mt-4 text-4xl font-semibold tracking-tight text-white">
                  {metric.value}
                </p>
                <p className="mt-2 text-sm font-semibold text-teal-300">{metric.delta}</p>
                <p className="mt-4 text-sm leading-6 text-slate-300">{metric.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-screen-2xl px-6 py-16 lg:px-8">
        <SectionHeading
          eyebrow="Market snapshot"
          title="Signals worth watching this week"
          description="A concise view of the indicators driving brokerage, underwriting, and capital allocation conversations right now."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-4">
          {data.marketMetrics.map((metric) => (
            <MetricCard key={metric.label} {...metric} />
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-screen-2xl px-6 py-6 lg:px-8">
        <SectionHeading
          eyebrow="Coverage lines"
          title="Category intelligence by line of business"
          description="Track where underwriting appetite, severity, and renewal strategies are changing fastest."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {data.categories.map((category) => (
            <article
              key={category.slug}
              className="card-hover rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-2xl font-semibold text-slate-950">{category.name}</h3>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-700">
                  {category.lossPressure} pressure
                </span>
              </div>
              <p className="mt-4 text-sm font-medium text-teal-700">{category.focus}</p>
              <p className="mt-4 text-sm leading-6 text-slate-600">{category.description}</p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm">
                <span className="rounded-full bg-teal-50 px-3 py-1 font-semibold text-teal-700">
                  Premium trend: {category.premiumTrend}
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700">
                  {category.headline}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-screen-2xl gap-10 px-6 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div>
          <SectionHeading
            eyebrow="Latest headlines"
            title="Fresh market developments"
            description="The news feed focuses on pricing, appetite, severity, and placement strategy changes across the commercial market."
          />
          <div className="mt-10 grid gap-5">
            {featuredNews.map((item) => (
              <article
                key={item.slug}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
                  <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700">
                    {item.category}
                  </span>
                  <span>{item.source}</span>
                  <span>•</span>
                  <span>{item.publishedAt}</span>
                  <span>•</span>
                  <span>{item.readTime} min read</span>
                </div>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.summary}</p>
              </article>
            ))}
          </div>
        </div>

        <div>
          <SectionHeading
            eyebrow="Operating signals"
            title="Trend lines shaping renewal strategy"
            description="Actionable market signals that explain where teams are changing submissions, structure, and timing."
          />
          <div className="mt-10 grid gap-5">
            {data.trendSignals.map((trend) => (
              <article
                key={trend.title}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xl font-semibold text-slate-950">{trend.title}</h3>
                  <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                    {trend.timeframe}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-600">{trend.signal}</p>
                <p className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm font-medium text-slate-700">
                  {trend.impact}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-screen-2xl gap-10 px-6 py-10 lg:grid-cols-[1fr_1fr] lg:px-8">
        <div>
          <SectionHeading
            eyebrow="Company intelligence"
            title="Accounts under active review"
            description="Example profiles showing how line-specific concerns and appetite shifts come together in portfolio conversations."
          />
          <div className="mt-10 grid gap-5">
            {featuredCompanies.map((company) => (
              <article
                key={company.slug}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-950">{company.name}</h3>
                    <p className="text-sm text-slate-500">
                      {company.segment} • {company.headquarters}
                    </p>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                    Appetite: {company.appetite}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-600">{company.note}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {company.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div>
          <SectionHeading
            eyebrow="Advisory briefs"
            title="Recommended actions for client teams"
            description="Short-form insight notes built for account teams, renewal leaders, and finance stakeholders."
          />
          <div className="mt-10 grid gap-5">
            {data.insightBriefs.map((brief) => (
              <article
                key={brief.title}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
                  <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700">
                    {brief.theme}
                  </span>
                  <span>{brief.analyst}</span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-slate-950">{brief.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{brief.summary}</p>
                <ul className="mt-5 space-y-2 text-sm text-slate-700">
                  {brief.recommendedActions.map((action) => (
                    <li key={action} className="flex gap-3">
                      <span className="mt-1 h-2 w-2 rounded-full bg-teal-500" />
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
