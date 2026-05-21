"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetHeader,
} from "@/components/ui/sheet";
import { SidebarNav } from "./sidebar-nav";
import { ThemeToggle } from "./theme-toggle";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { BellIcon, MenuIcon, PlusIcon, SearchIcon } from "@/components/icons";
import { MockAvatar } from "@/components/mock-photo";
import Link from "next/link";
import { CommandPalette } from "./command-palette";

export function Topbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-2 border-b bg-background/80 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60 lg:px-6">
      <div className="flex items-center gap-2 lg:hidden">
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon-sm" aria-label="Open menu">
              <MenuIcon className="size-4" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 p-3 bg-sidebar">
            <SheetHeader className="sr-only">
              <SheetTitle>Navigation</SheetTitle>
            </SheetHeader>
            <SidebarNav onNavigate={() => setMobileOpen(false)} />
          </SheetContent>
        </Sheet>
      </div>

      <div className="flex flex-1 items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          className="text-muted-foreground gap-2 max-w-md w-full justify-start font-normal"
          onClick={() => setPaletteOpen(true)}
        >
          <SearchIcon className="size-4" />
          <span className="hidden sm:inline">
            Search orders, clients, properties…
          </span>
          <span className="inline sm:hidden">Search…</span>
          <kbd className="ml-auto hidden text-[10px] font-mono bg-muted text-muted-foreground rounded px-1.5 py-0.5 sm:inline">
            ⌘K
          </kbd>
        </Button>
        <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
      </div>

      <div className="flex items-center gap-1">
        <Button asChild variant="default" size="sm" className="hidden sm:inline-flex">
          <Link href="/orders/new">
            <PlusIcon className="size-4" />
            New order
          </Link>
        </Button>

        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Notifications"
              className="relative"
            >
              <BellIcon className="size-4" />
              <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-rose-500" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-80 p-0">
            <div className="border-b px-4 py-3">
              <p className="text-sm font-medium">Notifications</p>
            </div>
            <ul className="max-h-72 overflow-y-auto divide-y">
              {NOTIFICATIONS.map((n) => (
                <li key={n.id} className="px-4 py-3 space-y-0.5 text-sm">
                  <p className="text-foreground">{n.text}</p>
                  <p className="text-xs text-muted-foreground">{n.when}</p>
                </li>
              ))}
            </ul>
            <div className="border-t px-4 py-2 text-center">
              <button className="text-xs text-muted-foreground hover:text-foreground">
                Mark all as read
              </button>
            </div>
          </PopoverContent>
        </Popover>

        <ThemeToggle />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className="ml-1 outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full"
              aria-label="Account"
            >
              <MockAvatar
                seed="operator"
                name="Pat Owen"
                size={32}
                className="rounded-full"
              />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <div className="px-2 py-1.5">
              <p className="text-sm font-medium">Pat Owen</p>
              <p className="text-xs text-muted-foreground">
                Aperture Photo Studio
              </p>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Business settings</DropdownMenuItem>
            <DropdownMenuItem>Billing</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">Sign out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

const NOTIFICATIONS = [
  {
    id: "1",
    text: "Maya Okafor delivered photos for 412 Oak Ridge Ln.",
    when: "12 min ago",
  },
  {
    id: "2",
    text: "Invoice #5042 was paid by Jordan Patel.",
    when: "1h ago",
  },
  {
    id: "3",
    text: "New booking: Twilight shoot scheduled for Friday 5pm.",
    when: "3h ago",
  },
  {
    id: "4",
    text: "Drone availability conflict on Saturday — review schedule.",
    when: "yesterday",
  },
];
