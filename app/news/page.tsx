import MongoSetupNotice from "@/components/MongoSetupNotice";
import SectionHeading from "@/components/SectionHeading";
import { getSiteContent } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function NewsPage() {
  const { status, data } = await getSiteContent();

  if (!data) {
    return <MongoSetupNotice status={status} title="News needs backend content to render" />;
  }

  const highPriority = data.newsItems.filter((item) => item.priority === "High");
  const standardPriority = data.newsItems.filter((item) => item.priority === "Medium");

  return (
    <div className="mx-auto w-full max-w-screen-2xl px-6 py-16 lg:px-8">
      <SectionHeading
        eyebrow="News"
        title="Commercial market developments worth briefing"
        description="Stay aligned on the stories shaping pricing pressure, underwriting appetite, and the decisions account teams need to make next."
      />

      <div className="mt-10 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[2rem] border border-red-100 bg-red-50 p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-700">
            Priority watch
          </p>
          <div className="mt-6 grid gap-5">
            {highPriority.map((item) => (
              <article key={item.slug} className="rounded-3xl bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
                  <span className="rounded-full bg-red-50 px-3 py-1 font-semibold text-red-700">
                    {item.category}
                  </span>
                  <span>{item.publishedAt}</span>
                </div>
                <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-950">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.summary}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="grid gap-5">
          {standardPriority.map((item) => (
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
              <h2 className="mt-4 text-xl font-semibold tracking-tight text-slate-950">
                {item.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}