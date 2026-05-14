import Link from "next/link";
import { notFound } from "next/navigation";

import { deleteIdeaAction, upsertWatchlistAction } from "@/app/(app)/actions";
import { IdeaDetailNav } from "@/components/ideas/idea-detail-nav";
import { IdeaStatusBadge } from "@/components/ideas/idea-status-badge";
import { SourceLink } from "@/components/source-link";
import { ScoreBadge } from "@/components/scores/score-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getIdeaBundle } from "@/lib/db/repository";
import { getDisplayedConviction } from "@/lib/scoring/scoreIdea";
import { formatDateTime } from "@/lib/utils";

interface IdeaPageProps {
  params: Promise<{ id: string }>;
}

export default async function IdeaPage({ params }: IdeaPageProps) {
  const { id } = await params;
  const bundle = await getIdeaBundle(id);
  if (!bundle) {
    notFound();
  }

  const { idea, memo } = bundle;
  const displayedConviction = getDisplayedConviction(idea);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <IdeaStatusBadge status={idea.status} />
            <ScoreBadge score={displayedConviction.score} label="Conviction" />
          </div>
          <h1 className="mt-3 text-3xl font-semibold">{idea.title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {idea.ticker ?? "TBD"} · {idea.companyName ?? "No company set"} ·{" "}
            {idea.theme ?? "Unassigned"}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline">
            <Link href={`/api/export/memo/${idea.id}`}>Export memo</Link>
          </Button>
          <form action={upsertWatchlistAction}>
            <input name="ideaId" type="hidden" value={idea.id} />
            <input name="ticker" type="hidden" value={idea.ticker ?? ""} />
            <input
              name="companyName"
              type="hidden"
              value={idea.companyName ?? ""}
            />
            <Button type="submit" variant="secondary">
              Add to watchlist
            </Button>
          </form>
        </div>
      </div>

      <IdeaDetailNav current="overview" id={idea.id} />

      <div className="grid gap-4 xl:grid-cols-[1.4fr_0.8fr]">
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Thesis Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <p>{memo?.oneSentenceThesis ?? idea.initialThesis ?? "No thesis entered yet."}</p>
              <div className="grid gap-4 md:grid-cols-2">
                <InfoBlock label="Variant perception" value={memo?.variantPerception} />
                <InfoBlock label="Why now" value={memo?.whyNow} />
                <InfoBlock label="Next action" value={idea.nextAction} />
                <InfoBlock
                  label="Invalidation trigger"
                  value={idea.invalidationTrigger}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Risk / Reward</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-3">
              <InfoBlock label="Bull case" value={memo?.bullCase} />
              <InfoBlock label="Bear case" value={memo?.bearCase} />
              <InfoBlock label="Summary" value={memo?.riskRewardSummary} />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Scores</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <ScoreRow label="AI conviction" score={idea.aiConvictionScore} />
              <ScoreRow label="Human conviction" score={idea.humanConvictionScore} />
              <ScoreRow label="Asymmetry" score={idea.asymmetryScore} />
              <ScoreRow
                label="Research confidence"
                score={idea.researchConfidenceScore}
              />
              <p className="text-xs text-muted-foreground">
                Displayed conviction source: {displayedConviction.source}.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Research Metadata</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <InfoLine label="Created" value={formatDateTime(idea.createdAt)} />
              <InfoLine label="Updated" value={formatDateTime(idea.updatedAt)} />
              <InfoLine label="Sector" value={idea.sector ?? "Not set"} />
              <InfoLine label="Geography" value={idea.geography ?? "Not set"} />
              <InfoLine label="Source" value={<SourceLink href={idea.sourceUrl} />} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              <Button asChild variant="outline">
                <Link href={`/ideas/${idea.id}/edit`}>Edit idea</Link>
              </Button>
              <form action={deleteIdeaAction.bind(null, idea.id)}>
                <Button type="submit" variant="destructive">
                  Delete
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <SummaryCard label="Evidence items" value={bundle.evidenceItems.length} />
        <SummaryCard label="Catalysts" value={bundle.catalysts.length} />
        <SummaryCard label="Research runs" value={bundle.researchRuns.length} />
      </div>
    </div>
  );
}

function InfoBlock({
  label,
  value,
}: {
  label: string;
  value: string | null | undefined;
}) {
  return (
    <div className="rounded-md border bg-background p-4">
      <p className="text-xs font-medium uppercase text-muted-foreground">{label}</p>
      <p className="mt-2 text-sm text-foreground">{value ?? "Not written yet."}</p>
    </div>
  );
}

function InfoLine({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-right">{value}</span>
    </div>
  );
}

function ScoreRow({ label, score }: { label: string; score: number | null }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm text-muted-foreground">{label}</span>
      <ScoreBadge score={score} />
    </div>
  );
}

function SummaryCard({ label, value }: { label: string; value: number }) {
  return (
    <Card>
      <CardContent className="p-5">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="mt-2 text-2xl font-semibold">{value}</p>
      </CardContent>
    </Card>
  );
}
