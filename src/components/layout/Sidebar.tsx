"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Home, LayoutGrid, Library, Search, Compass, BookOpen, Users, Settings,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Sidebar — sticky left-nav, 280px expanded.
 *
 * Active state is driven by the current pathname rather than parent state —
 * a small concession to App Router conventions. Each nav item gets its
 * own route stub; only `/` is fully implemented in this initial release.
 *
 * Collapsing to the 64px icon rail (`var(--w-sidebar-collapsed)`) is
 * planned but stubbed — see Sidebar v2 in the design system backlog.
 */

interface NavItem {
  href: string;
  icon: LucideIcon;
  label: string;
  /** When true, exact path match is required (rather than prefix). */
  exact?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/",         icon: Home,       label: "Home",     exact: true },
  { href: "/overview", icon: LayoutGrid, label: "Overview" },
  { href: "/library",  icon: Library,    label: "Library" },
  { href: "/explore",  icon: Search,     label: "Explore" },
  { href: "/browse",   icon: Compass,    label: "Browse" },
  { href: "/blogs",    icon: BookOpen,   label: "Blogs" },
  { href: "/friends",  icon: Users,      label: "Friends" },
];

function isActive(pathname: string, item: NavItem) {
  if (item.exact) return pathname === item.href;
  return pathname === item.href || pathname.startsWith(item.href + "/");
}

export function Sidebar() {
  const pathname = usePathname() ?? "/";

  return (
    <aside
      className={cn(
        "flex flex-col shrink-0 w-sidebar h-screen sticky top-0",
        "bg-[#0A0A0A] border-r border-stroke-subtle",
        "pt-4 pb-6",
      )}
    >
      <div className="px-4 pb-4">
        <Image
          src="/logos/noah-logo-red.png"
          alt="NOAH"
          width={160}
          height={40}
          className="h-10 w-auto"
          priority
        />
      </div>

      <nav className="flex flex-col gap-1 px-3">
        {NAV_ITEMS.map((item) => {
          const active = isActive(pathname, item);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-[14px] h-[42px] px-4 rounded-md",
                "font-mono text-[12px] tracking-[0.04em] uppercase cursor-pointer",
                "border border-transparent",
                "transition-colors duration-fast ease-out",
                active
                  ? "bg-brand-red/10 border-brand-red text-brand-red"
                  : "text-content-muted hover:bg-surface-subtle hover:text-content-primary",
              )}
            >
              <span className="inline-flex items-center justify-center w-5 h-5">
                <Icon size={18} strokeWidth={active ? 2 : 1.5} />
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto px-3">
        <Link
          href="/settings"
          className={cn(
            "flex items-center gap-[14px] h-[42px] px-4 rounded-md",
            "font-mono text-[12px] tracking-[0.04em] uppercase",
            "text-content-muted hover:bg-surface-subtle hover:text-content-primary",
            "transition-colors duration-fast ease-out border border-transparent",
          )}
        >
          <span className="inline-flex items-center justify-center w-5 h-5">
            <Settings size={18} strokeWidth={1.5} />
          </span>
          Settings
        </Link>
      </div>
    </aside>
  );
}
