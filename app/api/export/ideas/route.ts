import { NextResponse } from "next/server";

import { listIdeas } from "@/lib/db/repository";
import { ideasToCsv } from "@/lib/export/csv";

export async function GET() {
  const ideas = await listIdeas();
  const csv = ideasToCsv(ideas);
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="investment-research-ideas.csv"',
    },
  });
}
