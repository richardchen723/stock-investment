import Link from "next/link";

import { IdeaStatusBadge } from "@/components/ideas/idea-status-badge";
import { ScoreBadge } from "@/components/scores/score-badge";
import { Button } from "@/components/ui/button";
import type { Idea } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export function IdeaTable({ ideas }: { ideas: Idea[] }) {
  return (
    <div className="overflow-hidden rounded-lg border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[980px] text-left text-sm">
          <thead className="bg-muted/70 text-xs uppercase text-muted-foreground">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Ticker</th>
              <th className="px-4 py-3">Theme</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">AI</th>
              <th className="px-4 py-3">Human</th>
              <th className="px-4 py-3">Asymmetry</th>
              <th className="px-4 py-3">Priority</th>
              <th className="px-4 py-3">Updated</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {ideas.map((idea) => (
              <tr className="align-top" key={idea.id}>
                <td className="px-4 py-3">
                  <Link
                    className="font-medium text-foreground underline-offset-4 hover:underline"
                    href={`/ideas/${idea.id}`}
                  >
                    {idea.title}
                  </Link>
                  <p className="mt-1 line-clamp-2 max-w-md text-xs text-muted-foreground">
                    {idea.nextAction ?? idea.initialThesis ?? "No next action set."}
                  </p>
                </td>
                <td className="px-4 py-3">{idea.ticker ?? "TBD"}</td>
                <td className="px-4 py-3">{idea.theme ?? "Unassigned"}</td>
                <td className="px-4 py-3">
                  <IdeaStatusBadge status={idea.status} />
                </td>
                <td className="px-4 py-3">
                  <ScoreBadge score={idea.aiConvictionScore} />
                </td>
                <td className="px-4 py-3">
                  <ScoreBadge score={idea.humanConvictionScore} />
                </td>
                <td className="px-4 py-3">
                  <ScoreBadge score={idea.asymmetryScore} />
                </td>
                <td className="px-4 py-3">{idea.priority}</td>
                <td className="px-4 py-3">{formatDate(idea.updatedAt)}</td>
                <td className="px-4 py-3">
                  <Button asChild size="sm" variant="outline">
                    <Link href={`/ideas/${idea.id}`}>Open</Link>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
