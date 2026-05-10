import Link from "next/link";
import type { SiteContentStatus } from "@/lib/site-content";

type MongoSetupNoticeProps = {
  status: SiteContentStatus;
  title: string;
};

export default function MongoSetupNotice({
  status,
  title,
}: MongoSetupNoticeProps) {
  const isUnconfigured = status === "unconfigured";

  return (
    <div className="mx-auto w-full max-w-screen-lg px-6 py-16 lg:px-8">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-700">
          MongoDB setup required
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950">
          {title}
        </h1>
        <p className="mt-4 text-sm leading-7 text-slate-600">
          {isUnconfigured
            ? "Add your MongoDB connection string to .env.local so the app can load live content from the backend."
            : "Your MongoDB connection is working, but the site content collection is empty. Seed the database to preview the full application locally."}
        </p>

        <div className="mt-6 rounded-2xl bg-slate-950 p-5 text-sm text-slate-100">
          <pre className="overflow-x-auto whitespace-pre-wrap font-mono">
            {isUnconfigured
              ? "MONGODB_URI=mongodb://localhost:27017/inriski"
              : "npm run seed"}
          </pre>
        </div>

        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <Link
            href="/"
            className="rounded-full bg-teal-600 px-4 py-2 font-semibold text-white transition hover:bg-teal-700"
          >
            Back to home
          </Link>
          <span className="rounded-full bg-slate-100 px-4 py-2 font-medium text-slate-700">
            Then run: npm run dev
          </span>
        </div>
      </div>
    </div>
  );
}