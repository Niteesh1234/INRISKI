"use client";

import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
} from "chart.js";
import { Bar, Doughnut, Line } from "react-chartjs-2";
import type { ChartSeries, PortfolioMixItem } from "@/lib/site-data";

ChartJS.register(
  ArcElement,
  BarElement,
  CategoryScale,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
);

type AnalyticsChartsProps = {
  rateChangeByLine: ChartSeries;
  quarterlyClaimSeverity: ChartSeries;
  portfolioMix: PortfolioMixItem[];
};

export default function AnalyticsCharts({
  rateChangeByLine,
  quarterlyClaimSeverity,
  portfolioMix,
}: AnalyticsChartsProps) {
  return (
    <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
      <div className="grid gap-6">
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-slate-950">Rate change by line</h3>
            <p className="mt-2 text-sm text-slate-600">
              Current pricing pressure across the primary lines most referenced in active renewals.
            </p>
          </div>
          <div className="h-72">
            <Bar
              data={{
                labels: rateChangeByLine.labels,
                datasets: [
                  {
                    label: "Rate change",
                    data: rateChangeByLine.values,
                    backgroundColor: [
                      "#0f766e",
                      "#0ea5e9",
                      "#0f766e",
                      "#ef4444",
                      "#8b5cf6",
                      "#f97316",
                    ],
                    borderRadius: 10,
                  },
                ],
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  y: {
                    ticks: { callback: (value) => `${value}%` },
                    grid: { color: "rgba(148, 163, 184, 0.2)" },
                  },
                  x: { grid: { display: false } },
                },
              }}
            />
          </div>
        </article>

        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-slate-950">Quarterly claim severity index</h3>
            <p className="mt-2 text-sm text-slate-600">
              A simple directional view showing how loss severity is compounding across recent quarters.
            </p>
          </div>
          <div className="h-72">
            <Line
              data={{
                labels: quarterlyClaimSeverity.labels,
                datasets: [
                  {
                    label: "Severity index",
                    data: quarterlyClaimSeverity.values,
                    borderColor: "#0f766e",
                    backgroundColor: "rgba(15, 118, 110, 0.15)",
                    fill: true,
                    tension: 0.35,
                    pointRadius: 4,
                    pointBackgroundColor: "#0f766e",
                  },
                ],
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  y: { grid: { color: "rgba(148, 163, 184, 0.2)" } },
                  x: { grid: { display: false } },
                },
              }}
            />
          </div>
        </article>
      </div>

      <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-slate-950">Portfolio mix</h3>
          <p className="mt-2 text-sm text-slate-600">
            Share of active advisory focus by line of business across the current operating portfolio.
          </p>
        </div>
        <div className="h-72">
          <Doughnut
            data={{
              labels: portfolioMix.map((item) => item.label),
              datasets: [
                {
                  data: portfolioMix.map((item) => item.value),
                  backgroundColor: portfolioMix.map((item) => item.color),
                  borderWidth: 0,
                },
              ],
            }}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              cutout: "68%",
              plugins: {
                legend: {
                  position: "bottom",
                  labels: {
                    usePointStyle: true,
                    boxWidth: 10,
                    padding: 18,
                  },
                },
              },
            }}
          />
        </div>
      </article>
    </div>
  );
}