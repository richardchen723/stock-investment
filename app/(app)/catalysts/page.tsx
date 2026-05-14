import Link from "next/link";

import {
  createCatalystAction,
  deleteCatalystAction,
  updateCatalystAction,
} from "@/app/(app)/actions";
import { CatalystForm } from "@/components/catalysts/catalyst-form";
import { SourceLink } from "@/components/source-link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { catalystStatusLabels, catalystTypeLabels } from "@/lib/constants";
import { listCatalysts, listIdeas } from "@/lib/db/repository";
import { formatDate } from "@/lib/utils";

export default async function CatalystsPage() {
  const [catalysts, ideas] = await Promise.all([listCatalysts(), listIdeas()]);
  const ideaById = new Map(ideas.map((idea) => [idea.id, idea]));

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">
          Catalyst calendar
        </p>
        <h1 className="mt-2 text-3xl font-semibold">Time-bound thesis checks</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Track earnings, product launches, customer orders, policy events, and
          other moments that could move a case from speculation to evidence.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Add catalyst</CardTitle>
        </CardHeader>
        <CardContent>
          <CatalystForm
            action={createCatalystAction}
            ideas={ideas}
            submitLabel="Add catalyst"
          />
        </CardContent>
      </Card>
      {catalysts.length ? (
        <div className="space-y-4">
          {catalysts.map((catalyst) => {
            const idea = ideaById.get(catalyst.ideaId);
            return (
              <Card key={catalyst.id}>
                <CardHeader>
                  <CardTitle>{catalyst.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {idea ? (
                      <Link
                        className="underline-offset-4 hover:underline"
                        href={`/ideas/${idea.id}/catalysts`}
                      >
                        {idea.ticker ?? "TBD"} · {idea.title}
                      </Link>
                    ) : (
                      "Unknown idea"
                    )}{" "}
                    · {formatDate(catalyst.expectedDate)} ·{" "}
                    {catalystTypeLabels[catalyst.catalystType]} ·{" "}
                    {catalystStatusLabels[catalyst.status]}
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm">
                    {catalyst.expectedImpact ?? "No impact statement yet."}
                  </p>
                  <SourceLink href={catalyst.sourceUrl} />
                  <details className="rounded-md border bg-background p-4">
                    <summary className="cursor-pointer text-sm font-medium">Edit</summary>
                    <div className="mt-4">
                      <CatalystForm
                        action={updateCatalystAction.bind(null, catalyst.id)}
                        catalyst={catalyst}
                        ideas={ideas}
                        submitLabel="Update catalyst"
                      />
                    </div>
                  </details>
                  <form action={deleteCatalystAction.bind(null, catalyst.id)}>
                    <Button size="sm" type="submit" variant="destructive">
                      Delete catalyst
                    </Button>
                  </form>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <EmptyState
          description="Add expected events or uncertain timeframes that matter to a thesis."
          title="No catalysts yet"
        />
      )}
    </div>
  );
}
