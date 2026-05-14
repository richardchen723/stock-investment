import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    {
      error:
        "Research run detail APIs are reserved for Phase 2 after AI run persistence is enabled.",
    },
    { status: 501 },
  );
}
