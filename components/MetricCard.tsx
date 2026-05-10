type MetricCardProps = {
  label: string;
  value: string;
  delta: string;
  context: string;
};

export default function MetricCard({
  label,
  value,
  delta,
  context,
}: MetricCardProps) {
  return (
    <article className="card-hover rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <div className="mt-4 flex items-end justify-between gap-4">
        <p className="text-4xl font-semibold tracking-tight text-slate-950">{value}</p>
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          {delta}
        </span>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-600">{context}</p>
    </article>
  );
}