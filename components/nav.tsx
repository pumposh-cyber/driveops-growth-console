"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  GitBranch,
  BarChart3,
  Network,
  FileText,
  Zap,
  Activity,
  PenLine,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Overview", icon: Zap, external: false },
  { href: "/dashboard", label: "Operations", icon: LayoutDashboard, external: false },
  { href: "/dasher-readiness", label: "Dasher Readiness", icon: Users, external: false },
  { href: "/workflow", label: "Workflow Harness", icon: GitBranch, external: false },
  { href: "/metrics", label: "Metrics", icon: BarChart3, external: false },
  { href: "/architecture", label: "Architecture", icon: Network, external: false },
  { href: "/spec", label: "Product Spec", icon: FileText, external: false },
  { href: "/wireframe.html", label: "Wireframe", icon: PenLine, external: true },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6">
        <div className="flex h-14 items-center justify-between gap-6">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary">
              <Activity className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-sm tracking-tight hidden sm:block">
              DriveOps Growth Console
            </span>
            <span className="font-semibold text-sm tracking-tight sm:hidden">
              DriveOps
            </span>
          </Link>

          {/* Links */}
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
            {navItems.map(({ href, label, icon: Icon, external }) => {
              const active =
                !external && (href === "/" ? pathname === "/" : pathname.startsWith(href));
              return external ? (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors",
                    "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                  )}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span className="hidden lg:block">{label}</span>
                </a>
              ) : (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors",
                    active
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                  )}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span className="hidden lg:block">{label}</span>
                </Link>
              );
            })}
          </div>

          {/* Status pill */}
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </span>
            <span className="text-xs text-muted-foreground hidden sm:block">Live</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
