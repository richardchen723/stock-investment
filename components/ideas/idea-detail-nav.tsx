import Link from "next/link";

import { cn } from "@/lib/utils";

const tabs = [
  { href: "", label: "Overview" },
  { href: "/memo", label: "Memo" },
  { href: "/evidence", label: "Evidence" },
  { href: "/catalysts", label: "Catalysts" },
];

export function IdeaDetailNav({
  id,
  current,
}: {
  id: string;
  current: "overview" | "memo" | "evidence" | "catalysts";
}) {
  return (
    <div className="flex gap-2 overflow-x-auto border-b pb-3">
      {tabs.map((tab) => {
        const key = tab.href ? tab.href.slice(1) : "overview";
        return (
          <Link
            className={cn(
              "rounded-md px-3 py-2 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground",
              current === key && "bg-muted text-foreground",
            )}
            href={`/ideas/${id}${tab.href}`}
            key={tab.label}
          >
            {tab.label}
          </Link>
        );
      })}
      <Link
        className="rounded-md px-3 py-2 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground"
        href={`/ideas/${id}/edit`}
      >
        Edit
      </Link>
    </div>
  );
}
