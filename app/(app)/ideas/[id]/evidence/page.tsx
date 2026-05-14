import { notFound } from "next/navigation";

import {
  createEvidenceAction,
  deleteEvidenceAction,
  updateEvidenceAction,
} from "@/app/(app)/actions";
import { EvidenceDirectionBadge } from "@/components/evidence/evidence-direction-badge";
import { EvidenceForm } from "@/components/evidence/evidence-form";
import { IdeaDetailNav } from "@/components/ideas/idea-detail-nav";
import { SourceLink } from "@/components/source-link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { getIdeaBundle, listIdeas } from "@/lib/db/repository";
import { formatDate } from "@/lib/utils";

interface IdeaEvidencePageProps {
  params: Promise<{ id: string }>;
}

export default async function IdeaEvidencePage({
  params,
}: IdeaEvidencePageProps) {
  const { id } = await params;
  const [bundle, ideas] = await Promise.all([getIdeaBundle(id), listIdeas()]);
  if (!bundle) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">
          Evidence
        </p>
        <h1 className="mt-2 text-3xl font-semibold">{bundle.idea.title}</h1>
      </div>
      <IdeaDetailNav current="evidence" id={bundle.idea.id} />
      <Card>
        <CardHeader>
          <CardTitle>Add evidence</CardTitle>
        </CardHeader>
        <CardContent>
          <EvidenceForm
            action={createEvidenceAction}
            fixedIdeaId={bundle.idea.id}
            ideas={ideas}
            submitLabel="Add evidence"
          />
        </CardContent>
      </Card>
      <EvidenceList
        evidenceItems={bundle.evidenceItems}
        ideas={ideas}
      />
    </div>
  );
}

export function EvidenceList({
  evidenceItems,
  ideas,
}: {
  evidenceItems: Awaited<ReturnType<typeof getIdeaBundle>> extends infer Bundle
    ? Bundle extends { evidenceItems: infer Items }
      ? Items
      : never
    : never;
  ideas: Awaited<ReturnType<typeof listIdeas>>;
}) {
  if (!evidenceItems.length) {
    return (
      <EmptyState
        description="Add source-backed support, counter-evidence, and neutral observations."
        title="No evidence items yet"
      />
    );
  }

  return (
    <div className="space-y-4">
      {evidenceItems.map((item) => (
        <Card key={item.id}>
          <CardHeader className="flex-row items-start justify-between gap-4">
            <div>
              <CardTitle>{item.sourceTitle ?? "Untitled source"}</CardTitle>
              <p className="mt-2 text-sm text-muted-foreground">
                {formatDate(item.publishedDate)} · reliability{" "}
                {item.reliabilityScore ?? "N/A"} · strength {item.strengthScore ?? "N/A"}
              </p>
            </div>
            <EvidenceDirectionBadge direction={item.evidenceDirection} />
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm">{item.summary}</p>
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <SourceLink href={item.sourceUrl} />
              <span>Review: {item.humanReviewStatus ?? "unreviewed"}</span>
            </div>
            <details className="rounded-md border bg-background p-4">
              <summary className="cursor-pointer text-sm font-medium">Edit</summary>
              <div className="mt-4">
                <EvidenceForm
                  action={updateEvidenceAction.bind(null, item.id)}
                  ideas={ideas}
                  item={item}
                  submitLabel="Update evidence"
                />
              </div>
            </details>
            <form action={deleteEvidenceAction.bind(null, item.id)}>
              <Button size="sm" type="submit" variant="destructive">
                Delete evidence
              </Button>
            </form>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
