import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      error:
        "Binary uploads are reserved for the Supabase Storage integration. Use the Documents page to track document metadata in Phase 1.",
    },
    { status: 501 },
  );
}
