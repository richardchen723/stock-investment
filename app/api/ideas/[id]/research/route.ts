import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      error:
        "AI research runs are intentionally deferred to Phase 2. Phase 1 supports manual research data entry only.",
    },
    { status: 501 },
  );
}
