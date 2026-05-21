"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  AperturIcon,
  CalendarIcon,
  CameraIcon,
  HomeIcon,
  ImageIcon,
  ReceiptIcon,
  SettingsIcon,
  SparklesIcon,
  UsersIcon,
  WandSparklesIcon,
  type LucideIcon,
} from "@/components/icons";

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  exact?: boolean;
}

interface NavSection {
  label: string;
  items: NavItem[];
}

const SECTIONS: NavSection[] = [
  {
    label: "Workspace",
    items: [
      { href: "/", label: "Dashboard", icon: HomeIcon, exact: true },
      { href: "/calendar", label: "Calendar", icon: CalendarIcon },
    ],
  },
  {
    label: "Sales",
    items: [
      { href: "/orders", label: "Orders", icon: CameraIcon },
      { href: "/clients", label: "Clients", icon: UsersIcon },
      { href: "/invoices", label: "Invoices", icon: ReceiptIcon },
    ],
  },
  {
    label: "Catalog",
    items: [
      { href: "/services", label: "Services", icon: SparklesIcon },
      { href: "/properties", label: "Properties", icon: ImageIcon },
    ],
  },
  {
    label: "Team",
    items: [
      { href: "/team", label: "Photographers", icon: WandSparklesIcon },
      { href: "/settings", label: "Settings", icon: SettingsIcon },
    ],
  },
];

function isActive(pathname: string, item: NavItem) {
  if (item.exact) return pathname === item.href;
  return pathname === item.href || pathname.startsWith(item.href + "/");
}

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-1 h-full">
      <div className="flex items-center gap-2 px-3 pt-2 pb-5">
        <div className="size-8 rounded-md bg-foreground text-background grid place-items-center">
          <AperturIcon className="size-4" />
        </div>
        <div className="leading-tight">
          <p className="text-sm font-semibold">Aperture</p>
          <p className="text-[11px] text-muted-foreground">Photo studio</p>
        </div>
      </div>
      <div className="flex flex-col gap-5 flex-1">
        {SECTIONS.map((section) => (
          <div key={section.label}>
            <p className="px-3 pb-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              {section.label}
            </p>
            <ul className="flex flex-col gap-0.5">
              {section.items.map((item) => {
                const active = isActive(pathname, item);
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      className={cn(
                        "flex items-center gap-2.5 rounded-md px-3 py-1.5 text-sm transition-colors",
                        active
                          ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                          : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
                      )}
                    >
                      <Icon className="size-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <div className="rounded-lg border border-dashed bg-sidebar-accent/40 p-3 mx-1 mb-1">
        <p className="text-xs font-medium">Frontend preview</p>
        <p className="text-[11px] text-muted-foreground mt-0.5">
          Mock data only. No backend yet — refresh resets session changes.
        </p>
      </div>
    </nav>
  );
}
