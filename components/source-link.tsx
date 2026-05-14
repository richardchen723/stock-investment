import { ExternalLink } from "lucide-react";

export function SourceLink({ href, label }: { href: string | null; label?: string }) {
  if (!href) {
    return <span className="text-muted-foreground">No source</span>;
  }

  return (
    <a
      className="inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline"
      href={href}
      rel="noreferrer"
      target="_blank"
    >
      {label ?? "Source"}
      <ExternalLink className="h-3 w-3" />
    </a>
  );
}
