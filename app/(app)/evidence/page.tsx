import Link from "next/link";

import {
  createEvidenceAction,
  deleteEvidenceAction,
  updateEvidenceAction,
} from "@/app/(app)/actions";
import { EvidenceDirectionBadge } from "@/components/evidence/evidence-direction-badge";
import { EvidenceForm } from "@/components/evidence/evidence-form";
import { SourceLink } from "@/components/source-link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { listEvidenceItems, listIdeas } from "@/lib/db/repository";
import { formatDate } from "@/lib/utils";

export default async function EvidencePage() {
  const [evidenceItems, ideas] = await Promise.all([
    listEvidenceItems(),
    listIdeas(),
  ]);
  const ideaById = new Map(ideas.map((idea) => [idea.id, idea]));

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">
          Evidence tracker
        </p>
        <h1 className="mt-2 text-3xl font-semibold">Sources, support, and red flags</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Every thesis needs support, neutral observations, and contradiction
          checks before conviction moves higher.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Add evidence</CardTitle>
        </CardHeader>
        <CardContent>
          <EvidenceForm
            action={createEvidenceAction}
            ideas={ideas}
            submitLabel="Add evidence"
          />
        </CardContent>
      </Card>
      {evidenceItems.length ? (
        <div className="space-y-4">
          {evidenceItems.map((item) => {
            const idea = ideaById.get(item.ideaId);
            return (
              <Card key={item.id}>
                <CardHeader className="flex-row items-start justify-between gap-4">
                  <div>
                    <CardTitle>{item.sourceTitle ?? "Untitled source"}</CardTitle>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {idea ? (
                        <Link
                          className="underline-offset-4 hover:underline"
                          href={`/ideas/${idea.id}/evidence`}
                        >
                          {idea.ticker ?? "TBD"} · {idea.title}
                        </Link>
                      ) : (
                        "Unknown idea"
                      )}{" "}
                      · {formatDate(item.publishedDate)}
                    </p>
                  </div>
                  <EvidenceDirectionBadge direction={item.evidenceDirection} />
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm">{item.summary}</p>
                  <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                    <SourceLink href={item.sourceUrl} />
                    <span>Reliability: {item.reliabilityScore ?? "N/A"}</span>
                    <span>Strength: {item.strengthScore ?? "N/A"}</span>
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
            );
          })}
        </div>
      ) : (
        <EmptyState
          description="Add source-backed support and contradiction checks for each idea."
          title="No evidence items yet"
        />
      )}
    </div>
  );
}
