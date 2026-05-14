import Link from "next/link";
import {
  BarChart3,
  BookOpenText,
  CalendarDays,
  FileText,
  Gauge,
  Inbox,
  LogOut,
  Settings,
  ShieldAlert,
  Star,
} from "lucide-react";

import { signOutAction } from "@/app/login/actions";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { appName, researchDisclaimer } from "@/lib/constants";
import type { User } from "@/lib/types";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
  { href: "/ideas", label: "Idea Inbox", icon: Inbox },
  { href: "/watchlist", label: "Watchlist", icon: Star },
  { href: "/evidence", label: "Evidence", icon: BookOpenText },
  { href: "/catalysts", label: "Catalysts", icon: CalendarDays },
  { href: "/documents", label: "Documents", icon: FileText },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AppShell({
  user,
  children,
}: {
  user: User;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r bg-card/90 backdrop-blur lg:block">
        <div className="flex h-full flex-col">
          <div className="border-b p-5">
            <Link className="flex items-center gap-3" href="/dashboard">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Gauge className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold leading-tight">{appName}</p>
                <p className="text-xs text-muted-foreground">Private research OS</p>
              </div>
            </Link>
          </div>
          <nav className="flex-1 space-y-1 p-3">
            {navItems.map((item) => (
              <Link
                className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground"
                href={item.href}
                key={item.href}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="border-t p-4">
            <div className="rounded-md border bg-muted/40 p-3 text-xs text-muted-foreground">
              <ShieldAlert className="mb-2 h-4 w-4 text-primary" />
              {researchDisclaimer}
            </div>
          </div>
        </div>
      </aside>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b bg-background/80 backdrop-blur">
          <div className="flex min-h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div>
              <p className="text-sm font-medium">{user.name ?? user.email}</p>
              <p className="text-xs text-muted-foreground">
                Manual research workflow, Phase 1
              </p>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <form action={signOutAction}>
                <Button aria-label="Sign out" size="icon" type="submit" variant="outline">
                  <LogOut className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </div>
          <nav className="flex gap-2 overflow-x-auto border-t px-4 py-2 lg:hidden">
            {navItems.map((item) => (
              <Link
                className="flex shrink-0 items-center gap-2 rounded-md border px-3 py-2 text-xs text-muted-foreground"
                href={item.href}
                key={item.href}
              >
                <item.icon className="h-3.5 w-3.5" />
                {item.label}
              </Link>
            ))}
          </nav>
        </header>
        <main className="px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
