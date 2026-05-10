import MongoSetupNotice from "@/components/MongoSetupNotice";
import SectionHeading from "@/components/SectionHeading";
import { getSiteContent } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function CategoriesPage() {
  const { status, data } = await getSiteContent();

  if (!data) {
    return <MongoSetupNotice status={status} title="Categories need backend content to render" />;
  }

  return (
    <div className="mx-auto w-full max-w-screen-2xl px-6 py-16 lg:px-8">
      <SectionHeading
        eyebrow="Categories"
        title="Line-by-line commercial risk intelligence"
        description="Compare pricing movement, underwriting pressure, and placement themes across the core commercial insurance categories your teams manage every week."
      />

      <div className="mt-10 grid gap-6 xl:grid-cols-2">
        {data.categories.map((category) => (
          <article
            key={category.slug}
            className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
                {category.name}
              </h2>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-700">
                {category.lossPressure} pressure
              </span>
            </div>
            <p className="mt-4 text-sm font-medium text-teal-700">{category.focus}</p>
            <p className="mt-4 text-sm leading-7 text-slate-600">{category.description}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Premium movement
                </p>
                <p className="mt-2 text-lg font-semibold text-slate-950">
                  {category.premiumTrend}
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Key headline
                </p>
                <p className="mt-2 text-sm font-medium text-slate-800">
                  {category.headline}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}