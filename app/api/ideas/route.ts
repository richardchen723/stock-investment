import { NextResponse } from "next/server";

import { createIdea, listIdeas } from "@/lib/db/repository";

export async function GET() {
  const ideas = await listIdeas();
  return NextResponse.json({ ideas });
}

export async function POST(request: Request) {
  const body = await request.json();
  if (!body.title || typeof body.title !== "string") {
    return NextResponse.json({ error: "title is required" }, { status: 400 });
  }

  const idea = await createIdea({
    title: body.title,
    ticker: body.ticker ?? null,
    companyName: body.companyName ?? null,
    theme: body.theme ?? null,
    rawInput: body.rawInput ?? null,
    sourceUrl: body.sourceUrl ?? null,
    initialThesis: body.initialThesis ?? null,
  });
  return NextResponse.json({ idea }, { status: 201 });
}
