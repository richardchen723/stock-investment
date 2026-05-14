import { ShieldCheck } from "lucide-react";

import { signInAction } from "@/app/login/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { appName, researchDisclaimer } from "@/lib/constants";

interface LoginPageProps {
  searchParams: Promise<{ next?: string }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <Card className="w-full max-w-md shadow-panel">
        <CardHeader>
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <ShieldCheck className="h-5 w-5" aria-hidden />
          </div>
          <CardTitle className="text-2xl">{appName}</CardTitle>
          <p className="text-sm text-muted-foreground">
            Private demo sign-in for the Phase 1 research dashboard.
          </p>
        </CardHeader>
        <CardContent>
          <form action={signInAction} className="space-y-4">
            <input name="next" type="hidden" value={params.next ?? "/dashboard"} />
            <div className="rounded-md border bg-muted/50 p-4 text-sm text-muted-foreground">
              {researchDisclaimer}
            </div>
            <Button className="w-full" type="submit">
              Enter private dashboard
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
