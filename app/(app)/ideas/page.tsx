import Link from "next/link";
import { Download, Plus } from "lucide-react";

import { IdeaTable } from "@/components/ideas/idea-table";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { listIdeas } from "@/lib/db/repository";

export default async function IdeasPage() {
  const ideas = await listIdeas();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">
            Idea inbox
          </p>
          <h1 className="mt-2 text-3xl font-semibold">Research pipeline</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Capture raw tickers, articles, theses, and source links before any
            research score is allowed to become conviction.
          </p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <Link href="/api/export/ideas">
              <Download className="h-4 w-4" />
              Export CSV
            </Link>
          </Button>
          <Button asChild>
            <Link href="/ideas/new">
              <Plus className="h-4 w-4" />
              New idea
            </Link>
          </Button>
        </div>
      </div>

      {ideas.length > 0 ? (
        <IdeaTable ideas={ideas} />
      ) : (
        <EmptyState
          action={
            <Button asChild>
              <Link href="/ideas/new">Create first idea</Link>
            </Button>
          }
          description="Start with a ticker, pasted source, article URL, or personal research note."
          title="No ideas yet"
        />
      )}
    </div>
  );
}
