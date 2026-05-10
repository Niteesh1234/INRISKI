import MongoSetupNotice from "@/components/MongoSetupNotice";
import SectionHeading from "@/components/SectionHeading";
import { getSiteContent } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function CompaniesPage() {
  const { status, data } = await getSiteContent();

  if (!data) {
    return <MongoSetupNotice status={status} title="Companies need backend content to render" />;
  }

  return (
    <div className="mx-auto w-full max-w-screen-2xl px-6 py-16 lg:px-8">
      <SectionHeading
        eyebrow="Companies"
        title="Account-level intelligence for active portfolios"
        description="A company view helps connect market movement to real buying profiles, operating footprints, and renewal priorities."
      />

      <div className="mt-10 grid gap-6 xl:grid-cols-2">
        {data.companies.map((company) => (
          <article
            key={company.slug}
            className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
                  {company.name}
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  {company.segment} • {company.headquarters}
                </p>
              </div>
              <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
                Appetite: {company.appetite}
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Renewal retention
                </p>
                <p className="mt-2 text-2xl font-semibold text-slate-950">
                  {company.renewalRetention}
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Core focus areas
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {company.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-6 text-sm leading-7 text-slate-600">{company.note}</p>
          </article>
        ))}
      </div>
    </div>
  );
}