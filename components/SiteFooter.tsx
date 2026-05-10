import Link from "next/link";

const links = [
  { href: "/news", label: "News" },
  { href: "/trends", label: "Trends" },
  { href: "/insights", label: "Insights" },
  { href: "/dashboard", label: "Analytics" },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid w-full max-w-screen-2xl gap-8 px-6 py-10 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
        <div className="space-y-3">
          <p className="text-lg font-semibold text-slate-950">InRiski</p>
          <p className="max-w-2xl text-sm leading-6 text-slate-600">
            Commercial risk intelligence for brokers, underwriters, and finance leaders making faster portfolio decisions.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition hover:text-teal-700"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}