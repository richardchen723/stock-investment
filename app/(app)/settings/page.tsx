import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { defaultThemes, researchDisclaimer, scoreBands } from "@/lib/constants";
import { listAuditLogs } from "@/lib/db/repository";
import { formatDateTime } from "@/lib/utils";

export default async function SettingsPage() {
  const logs = await listAuditLogs();
  const hasDatabaseUrl = Boolean(process.env.DATABASE_URL);
  const hasSupabaseUrl = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">
          Settings
        </p>
        <h1 className="mt-2 text-3xl font-semibold">Workspace configuration</h1>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Safety posture</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>{researchDisclaimer}</p>
            <p>No brokerage integration, trade execution, X monitoring, or autonomous idea discovery is implemented in Phase 1.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Environment</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <EnvRow label="DATABASE_URL" ready={hasDatabaseUrl} />
            <EnvRow label="NEXT_PUBLIC_SUPABASE_URL" ready={hasSupabaseUrl} />
            <EnvRow label="OPENAI_API_KEY" ready={Boolean(process.env.OPENAI_API_KEY)} />
            <p className="text-muted-foreground">
              Local demo persistence uses <code>data/store.json</code>. Apply
              <code> lib/db/migrations/0000_initial.sql </code>
              when connecting Supabase Postgres.
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Score bands</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {scoreBands.map((band) => (
              <div className="flex items-center justify-between gap-4" key={band.label}>
                <span className="text-sm text-muted-foreground">{band.min}+ points</span>
                <Badge tone={band.tone}>{band.label}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Theme list</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {defaultThemes.map((theme) => (
              <Badge key={theme} tone="muted">
                {theme}
              </Badge>
            ))}
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Recent audit log</CardTitle>
        </CardHeader>
        <CardContent>
          {logs.length ? (
            <div className="space-y-2">
              {logs.slice(0, 12).map((log) => (
                <div
                  className="flex flex-wrap items-center justify-between gap-3 rounded-md border bg-background p-3 text-sm"
                  key={log.id}
                >
                  <span>
                    {log.action} {log.entityType}
                  </span>
                  <span className="text-muted-foreground">
                    {formatDateTime(log.createdAt)}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              No changes recorded in this local store yet.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function EnvRow({ label, ready }: { label: string; ready: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <code className="text-xs">{label}</code>
      <Badge tone={ready ? "emerald" : "muted"}>{ready ? "Set" : "Not set"}</Badge>
    </div>
  );
}
