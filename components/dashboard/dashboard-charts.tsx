"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { Idea } from "@/lib/types";

const colors = ["#14b8a6", "#38bdf8", "#f59e0b", "#f97316", "#e11d48", "#8b5cf6"];

export function DashboardCharts({
  statusChart,
  themeChart,
  convictionDistribution,
  ideas,
}: {
  statusChart: Array<{ name: string; value: number }>;
  themeChart: Array<{ name: string; value: number }>;
  convictionDistribution: Array<{ name: string; value: number }>;
  ideas: Idea[];
}) {
  const scatterData = ideas
    .filter(
      (idea) =>
        idea.downsideRiskScore !== null &&
        idea.upsideScore !== null &&
        (idea.humanConvictionScore ?? idea.aiConvictionScore) !== null,
    )
    .map((idea) => ({
      name: idea.ticker ?? idea.title,
      x: idea.downsideRiskScore,
      y: idea.upsideScore,
      z: idea.humanConvictionScore ?? idea.aiConvictionScore ?? 20,
      status: idea.status,
    }));

  return (
    <div className="grid gap-4 xl:grid-cols-3">
      <ChartPanel title="Ideas by Status">
        <ResponsiveContainer height={230} width="100%">
          <PieChart>
            <Pie data={statusChart} dataKey="value" innerRadius={52} nameKey="name">
              {statusChart.map((_, index) => (
                <Cell fill={colors[index % colors.length]} key={index} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </ChartPanel>
      <ChartPanel title="Conviction Distribution">
        <ResponsiveContainer height={230} width="100%">
          <BarChart data={convictionDistribution}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.25)" />
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis allowDecimals={false} stroke="#94a3b8" />
            <Tooltip />
            <Bar dataKey="value" fill="#14b8a6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartPanel>
      <ChartPanel title="Risk / Reward Map">
        <ResponsiveContainer height={230} width="100%">
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.25)" />
            <XAxis
              dataKey="x"
              name="Downside risk"
              stroke="#94a3b8"
              type="number"
              unit=""
            />
            <YAxis
              dataKey="y"
              name="Upside"
              stroke="#94a3b8"
              type="number"
              unit=""
            />
            <Tooltip cursor={{ strokeDasharray: "3 3" }} />
            <Scatter data={scatterData} fill="#38bdf8" name="Ideas" />
          </ScatterChart>
        </ResponsiveContainer>
      </ChartPanel>
      <div className="rounded-lg border bg-card p-5 xl:col-span-3">
        <h3 className="text-base font-semibold">Theme Summary</h3>
        <div className="mt-4 h-72">
          <ResponsiveContainer height="100%" width="100%">
            <BarChart data={themeChart} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.25)" />
              <XAxis allowDecimals={false} stroke="#94a3b8" type="number" />
              <YAxis
                dataKey="name"
                stroke="#94a3b8"
                tick={{ fontSize: 12 }}
                type="category"
                width={180}
              />
              <Tooltip />
              <Bar dataKey="value" fill="#f59e0b" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function ChartPanel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border bg-card p-5">
      <h3 className="text-base font-semibold">{title}</h3>
      <div className="mt-4">{children}</div>
    </div>
  );
}
