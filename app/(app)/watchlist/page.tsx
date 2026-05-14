import Link from "next/link";

import {
  deleteWatchlistAction,
  upsertWatchlistAction,
} from "@/app/(app)/actions";
import { ScoreBadge } from "@/components/scores/score-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { WatchlistForm } from "@/components/watchlist/watchlist-form";
import { listIdeas, listWatchlistItems } from "@/lib/db/repository";
import { getDisplayedConviction } from "@/lib/scoring/scoreIdea";
import { formatDate } from "@/lib/utils";

export default async function WatchlistPage() {
  const [watchlistItems, ideas] = await Promise.all([
    listWatchlistItems(),
    listIdeas(),
  ]);
  const ideaById = new Map(ideas.map((idea) => [idea.id, idea]));

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">
          Watchlist
        </p>
        <h1 className="mt-2 text-3xl font-semibold">Candidates for deeper work</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Promote reviewed research cases without deleting the underlying
          evidence, memo, or score history.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Add or update watchlist item</CardTitle>
        </CardHeader>
        <CardContent>
          <WatchlistForm
            action={upsertWatchlistAction}
            ideas={ideas}
            submitLabel="Save watchlist item"
          />
        </CardContent>
      </Card>
      {watchlistItems.length ? (
        <div className="overflow-hidden rounded-lg border bg-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[960px] text-left text-sm">
              <thead className="bg-muted/70 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">Idea</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Conviction</th>
                  <th className="px-4 py-3">Asymmetry</th>
                  <th className="px-4 py-3">Entry zone</th>
                  <th className="px-4 py-3">Next review</th>
                  <th className="px-4 py-3">Notes</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {watchlistItems.map((item) => {
                  const idea = ideaById.get(item.ideaId);
                  const conviction = idea ? getDisplayedConviction(idea).score : null;
                  return (
                    <tr className="align-top" key={item.id}>
                      <td className="px-4 py-3">
                        {idea ? (
                          <Link
                            className="font-medium underline-offset-4 hover:underline"
                            href={`/ideas/${idea.id}`}
                          >
                            {item.ticker ?? idea.ticker ?? "TBD"} · {idea.title}
                          </Link>
                        ) : (
                          item.ticker ?? "Unknown"
                        )}
                        <p className="mt-1 text-xs text-muted-foreground">
                          {item.companyName ?? idea?.companyName ?? "No company"}
                        </p>
                      </td>
                      <td className="px-4 py-3">{item.positionStatus ?? "Watchlist"}</td>
                      <td className="px-4 py-3">
                        <ScoreBadge score={conviction} />
                      </td>
                      <td className="px-4 py-3">
                        <ScoreBadge score={idea?.asymmetryScore ?? null} />
                      </td>
                      <td className="px-4 py-3">{item.targetEntryZone ?? "Not set"}</td>
                      <td className="px-4 py-3">{formatDate(item.nextReviewDate)}</td>
                      <td className="px-4 py-3">{item.notes ?? "No notes"}</td>
                      <td className="px-4 py-3">
                        <form action={deleteWatchlistAction.bind(null, item.id)}>
                          <Button size="sm" type="submit" variant="destructive">
                            Remove
                          </Button>
                        </form>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <EmptyState
          description="Promote ideas from their detail page or add one here."
          title="No watchlist items yet"
        />
      )}
    </div>
  );
}
