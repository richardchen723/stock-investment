import { NextResponse } from "next/server";

import { deleteIdea, getIdeaBundle, updateIdea } from "@/lib/db/repository";

interface IdeaRouteProps {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, { params }: IdeaRouteProps) {
  const { id } = await params;
  const bundle = await getIdeaBundle(id);
  if (!bundle) {
    return NextResponse.json({ error: "idea not found" }, { status: 404 });
  }

  return NextResponse.json(bundle);
}

export async function PATCH(request: Request, { params }: IdeaRouteProps) {
  const { id } = await params;
  const body = await request.json();
  const idea = await updateIdea(id, body);
  if (!idea) {
    return NextResponse.json({ error: "idea not found" }, { status: 404 });
  }

  return NextResponse.json({ idea });
}

export async function DELETE(_request: Request, { params }: IdeaRouteProps) {
  const { id } = await params;
  const deleted = await deleteIdea(id);
  if (!deleted) {
    return NextResponse.json({ error: "idea not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
