import * as React from "react";

import { cn } from "@/lib/utils";

type BadgeTone =
  | "default"
  | "emerald"
  | "sky"
  | "amber"
  | "orange"
  | "rose"
  | "muted";

const tones: Record<BadgeTone, string> = {
  default: "border-primary/30 bg-primary/10 text-primary",
  emerald:
    "border-emerald-400/30 bg-emerald-400/10 text-emerald-300 dark:text-emerald-300",
  sky: "border-sky-400/30 bg-sky-400/10 text-sky-300 dark:text-sky-300",
  amber: "border-amber-400/30 bg-amber-400/10 text-amber-300 dark:text-amber-300",
  orange:
    "border-orange-400/30 bg-orange-400/10 text-orange-300 dark:text-orange-300",
  rose: "border-rose-400/30 bg-rose-400/10 text-rose-300 dark:text-rose-300",
  muted: "border-border bg-muted text-muted-foreground",
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

export function Badge({ className, tone = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-1 text-xs font-medium leading-none",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
