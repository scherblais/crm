"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { useCrm } from "@/lib/store";
import {
  CalendarIcon,
  CameraIcon,
  ImageIcon,
  PlusIcon,
  ReceiptIcon,
  SparklesIcon,
  UsersIcon,
  HomeIcon,
} from "@/components/icons";

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const router = useRouter();
  const clients = useCrm((s) => s.clients);
  const properties = useCrm((s) => s.properties);
  const orders = useCrm((s) => s.orders);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onOpenChange]);

  const go = (path: string) => {
    onOpenChange(false);
    router.push(path);
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search orders, clients, properties…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        <CommandGroup heading="Quick actions">
          <CommandItem onSelect={() => go("/orders/new")}>
            <PlusIcon />
            New order
          </CommandItem>
          <CommandItem onSelect={() => go("/")}>
            <HomeIcon />
            Go to dashboard
          </CommandItem>
          <CommandItem onSelect={() => go("/calendar")}>
            <CalendarIcon />
            Open calendar
          </CommandItem>
          <CommandItem onSelect={() => go("/services")}>
            <SparklesIcon />
            Manage services
          </CommandItem>
          <CommandItem onSelect={() => go("/invoices")}>
            <ReceiptIcon />
            View invoices
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />
        <CommandGroup heading="Recent orders">
          {orders.slice(0, 6).map((o) => {
            const prop = properties.find((p) => p.id === o.propertyId);
            return (
              <CommandItem
                key={o.id}
                value={`order ${o.number} ${prop?.address}`}
                onSelect={() => go(`/orders/${o.id}`)}
              >
                <CameraIcon />
                <span className="text-muted-foreground">#{o.number}</span>
                <span>{prop?.address ?? "—"}</span>
              </CommandItem>
            );
          })}
        </CommandGroup>

        <CommandSeparator />
        <CommandGroup heading="Clients">
          {clients.slice(0, 6).map((c) => (
            <CommandItem
              key={c.id}
              value={`client ${c.name} ${c.brokerage}`}
              onSelect={() => go(`/clients/${c.id}`)}
            >
              <UsersIcon />
              {c.name}
              <span className="text-muted-foreground">{c.brokerage}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />
        <CommandGroup heading="Properties">
          {properties.slice(0, 6).map((p) => (
            <CommandItem
              key={p.id}
              value={`property ${p.address} ${p.city}`}
              onSelect={() => go(`/properties/${p.id}`)}
            >
              <ImageIcon />
              {p.address}
              <span className="text-muted-foreground">
                {p.city}, {p.state}
              </span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
