import { notFound } from "next/navigation";

import {
  createCatalystAction,
  deleteCatalystAction,
  updateCatalystAction,
} from "@/app/(app)/actions";
import { CatalystForm } from "@/components/catalysts/catalyst-form";
import { IdeaDetailNav } from "@/components/ideas/idea-detail-nav";
import { SourceLink } from "@/components/source-link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { catalystStatusLabels, catalystTypeLabels } from "@/lib/constants";
import { getIdeaBundle, listIdeas } from "@/lib/db/repository";
import { formatDate } from "@/lib/utils";

interface IdeaCatalystsPageProps {
  params: Promise<{ id: string }>;
}

export default async function IdeaCatalystsPage({
  params,
}: IdeaCatalystsPageProps) {
  const { id } = await params;
  const [bundle, ideas] = await Promise.all([getIdeaBundle(id), listIdeas()]);
  if (!bundle) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">
          Catalysts
        </p>
        <h1 className="mt-2 text-3xl font-semibold">{bundle.idea.title}</h1>
      </div>
      <IdeaDetailNav current="catalysts" id={bundle.idea.id} />
      <Card>
        <CardHeader>
          <CardTitle>Add catalyst</CardTitle>
        </CardHeader>
        <CardContent>
          <CatalystForm
            action={createCatalystAction}
            fixedIdeaId={bundle.idea.id}
            ideas={ideas}
            submitLabel="Add catalyst"
          />
        </CardContent>
      </Card>
      <CatalystList catalysts={bundle.catalysts} ideas={ideas} />
    </div>
  );
}

export function CatalystList({
  catalysts,
  ideas,
}: {
  catalysts: NonNullable<Awaited<ReturnType<typeof getIdeaBundle>>>["catalysts"];
  ideas: Awaited<ReturnType<typeof listIdeas>>;
}) {
  if (!catalysts.length) {
    return (
      <EmptyState
        description="Track dates, uncertain timeframes, and thesis-changing events."
        title="No catalysts yet"
      />
    );
  }

  return (
    <div className="space-y-4">
      {catalysts.map((catalyst) => (
        <Card key={catalyst.id}>
          <CardHeader>
            <CardTitle>{catalyst.title}</CardTitle>
            <p className="text-sm text-muted-foreground">
              {catalystTypeLabels[catalyst.catalystType]} ·{" "}
              {catalystStatusLabels[catalyst.status]} ·{" "}
              {formatDate(catalyst.expectedDate) || catalyst.expectedTimeframe}
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm">{catalyst.description ?? "No description."}</p>
            <p className="text-sm text-muted-foreground">
              {catalyst.expectedImpact ?? "No expected impact written yet."}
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
      ))}
    </div>
  );
}
