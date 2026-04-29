"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BookHeart, LayoutDashboard, ListChecks, BarChart3, History, LogOut, Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { ui } from "@/lib/messages-ro";
import { SyncBadge } from "./sync-badge";

const links = [
  { href: "/dashboard", label: ui.navHome, icon: LayoutDashboard },
  { href: "/curs", label: ui.navCourse, icon: BookHeart },
  { href: "/teste", label: ui.navTests, icon: ListChecks },
  { href: "/istoric", label: ui.navHistory, icon: History },
  { href: "/statistici", label: ui.navStats, icon: BarChart3 },
];

export function TopNav() {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-30 border-b border-blush-200/60 bg-white/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center gap-1 px-3 py-3 sm:gap-3 sm:px-6">
        <Link
          href="/dashboard"
          className="mr-1 flex items-center gap-2 rounded-full px-2 py-1 sm:mr-3"
        >
          <Heart className="h-5 w-5 text-blush-600 heart-led" fill="currentColor" />
          <span
            className="hidden text-2xl font-bold text-blush-700 sm:inline"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Carmelica
          </span>
        </Link>
        <nav className="flex flex-1 flex-wrap items-center gap-1">
          {links.map(({ href, label, icon: Icon }) => {
            const active =
              pathname === href || (href !== "/dashboard" && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold transition-colors",
                  active
                    ? "bg-blush-500 text-white shadow-sm"
                    : "text-rose-ink hover:bg-blush-100"
                )}
              >
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            );
          })}
        </nav>
        <SyncBadge />
        <button
          onClick={logout}
          className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-rose-ink hover:bg-blush-100"
          aria-label={ui.logout}
          title={ui.logout}
        >
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">{ui.logout}</span>
        </button>
      </div>
    </header>
  );
}
