import { NextResponse } from "next/server";

import { getIdeaBundle } from "@/lib/db/repository";
import { memoToMarkdown } from "@/lib/export/markdown";

interface MemoExportRouteProps {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, { params }: MemoExportRouteProps) {
  const { id } = await params;
  const bundle = await getIdeaBundle(id);
  if (!bundle) {
    return NextResponse.json({ error: "idea not found" }, { status: 404 });
  }

  const markdown = memoToMarkdown(bundle.idea, bundle.memo);
  return new NextResponse(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": `attachment; filename="${bundle.idea.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "")}-memo.md"`,
    },
  });
}
