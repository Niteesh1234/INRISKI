import MongoSetupNotice from "@/components/MongoSetupNotice";
import SectionHeading from "@/components/SectionHeading";
import { getSiteContent } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function InsightsPage() {
  const { status, data } = await getSiteContent();

  if (!data) {
    return <MongoSetupNotice status={status} title="Insights need backend content to render" />;
  }

  return (
    <div className="mx-auto w-full max-w-screen-2xl px-6 py-16 lg:px-8">
      <SectionHeading
        eyebrow="Insights"
        title="Short-form advisory briefs for account and portfolio leaders"
        description="Use these notes to frame internal renewal strategy meetings, underwriter discussions, and executive stakeholder updates."
      />

      <div className="mt-10 grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="grid gap-5">
          {data.insightBriefs.map((brief) => (
            <article
              key={brief.title}
              className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
            >
              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
                <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700">
                  {brief.theme}
                </span>
                <span>{brief.analyst}</span>
              </div>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950">
                {brief.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">{brief.summary}</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                {brief.recommendedActions.map((action) => (
                  <li key={action} className="flex gap-3">
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-teal-500" />
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <aside className="rounded-[2rem] border border-slate-200 bg-slate-950 p-8 text-white shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-300">
            Daily brief checklist
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white">
            Operating moves for the next renewal cycle
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            A practical checklist that turns the week’s market developments into a clearer action plan for account teams and leadership.
          </p>

          <ol className="mt-8 space-y-4">
            {data.operatingChecklist.map((item, index) => (
              <li key={item} className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-400 font-semibold text-slate-950">
                  {index + 1}
                </span>
                <span className="text-sm leading-6 text-slate-200">{item}</span>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </div>
  );
}