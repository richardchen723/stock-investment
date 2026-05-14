import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="max-w-md rounded-lg border bg-card p-8 text-center shadow-panel">
        <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">
          404
        </p>
        <h1 className="mt-3 text-2xl font-semibold">Research page not found</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          The requested research object may have been deleted or archived.
        </p>
        <Button asChild className="mt-6">
          <Link href="/dashboard">Back to dashboard</Link>
        </Button>
      </div>
    </main>
  );
}
