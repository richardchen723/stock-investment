import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";

import { DashboardCharts } from "@/components/dashboard/dashboard-charts";
import { IdeaStatusBadge } from "@/components/ideas/idea-status-badge";
import { ScoreBadge } from "@/components/scores/score-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getDashboardSnapshot } from "@/lib/db/repository";
import { formatDate } from "@/lib/utils";

export default async function DashboardPage() {
  const snapshot = await getDashboardSnapshot();
  const ideaById = new Map(snapshot.allIdeas.map((idea) => [idea.id, idea]));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">
            Research dashboard
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-normal">
            Evidence before conviction
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Track raw ideas, source-backed evidence, catalysts, and human
            overrides without turning research assistance into a trading system.
          </p>
        </div>
        <Button asChild>
          <Link href="/ideas/new">
            <Plus className="h-4 w-4" />
            New idea
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Total ideas" value={snapshot.metrics.totalIdeas} />
        <KpiCard label="Needs review" value={snapshot.metrics.needsReview} />
        <KpiCard label="Watchlist" value={snapshot.metrics.watchlistIdeas} />
        <KpiCard label="Active" value={snapshot.metrics.activeIdeas} />
        <KpiCard
          label="Avg AI conviction"
          value={snapshot.metrics.averageAiConviction ?? "N/A"}
        />
        <KpiCard
          label="Avg human conviction"
          value={snapshot.metrics.averageHumanConviction ?? "N/A"}
        />
        <KpiCard
          label="Avg asymmetry"
          value={snapshot.metrics.averageAsymmetry ?? "N/A"}
        />
        <KpiCard
          label="Catalysts next 30 days"
          value={snapshot.metrics.upcomingCatalysts}
        />
      </div>

      <DashboardCharts
        convictionDistribution={snapshot.convictionDistribution}
        ideas={snapshot.ideas}
        statusChart={snapshot.statusChart}
        themeChart={snapshot.themeChart}
      />

      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>Research Queue</CardTitle>
            <Button asChild size="sm" variant="outline">
              <Link href="/ideas">
                View ideas
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {snapshot.researchQueue.map((idea) => (
                <Link
                  className="block rounded-md border bg-background p-4 transition hover:border-primary/60"
                  href={`/ideas/${idea.id}`}
                  key={idea.id}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-medium">{idea.title}</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Priority {idea.priority} · {idea.theme ?? "Unassigned"}
                      </p>
                    </div>
                    <IdeaStatusBadge status={idea.status} />
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {idea.nextAction ?? "No next action set."}
                  </p>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>Upcoming Catalysts</CardTitle>
            <Button asChild size="sm" variant="outline">
              <Link href="/catalysts">
                Calendar
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {snapshot.upcomingCatalysts.map((catalyst) => {
                const idea = ideaById.get(catalyst.ideaId);
                return (
                  <div
                    className="rounded-md border bg-background p-4"
                    key={catalyst.id}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="font-medium">{catalyst.title}</p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {idea?.ticker ?? "TBD"} · {formatDate(catalyst.expectedDate)}
                        </p>
                      </div>
                      <ScoreBadge score={idea?.aiConvictionScore ?? null} label="AI" />
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground">
                      {catalyst.expectedImpact ?? "No impact statement yet."}
                    </p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function KpiCard({ label, value }: { label: string; value: string | number }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm text-muted-foreground">{label}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-3xl font-semibold">{value}</p>
      </CardContent>
    </Card>
  );
}
