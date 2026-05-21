"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PropertyStatusBadge } from "@/components/status-badge";
import { MockPhoto } from "@/components/mock-photo";
import { useCrm } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import {
  ArrowRightIcon,
  BedDoubleIcon,
  BathIcon,
  RulerIcon,
  SearchIcon,
  CameraIcon,
  FilmIcon,
  CompassIcon,
  LayersIcon,
} from "@/components/icons";

export default function PropertiesPage() {
  const properties = useCrm((s) => s.properties);
  const getClient = useCrm((s) => s.getClient);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (!search) return properties;
    const q = search.toLowerCase();
    return properties.filter(
      (p) =>
        p.address.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.state.toLowerCase().includes(q),
    );
  }, [properties, search]);

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Properties"
        description="Listings with delivered media. Click to view the agent-facing delivery page."
        actions={
          <div className="relative w-full sm:w-72">
            <SearchIcon className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by address or city…"
              className="pl-8"
            />
          </div>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => {
          const client = getClient(p.clientId);
          return (
            <Link
              key={p.id}
              href={`/properties/${p.id}`}
              target="_blank"
              className="group"
            >
              <Card className="overflow-hidden p-0 gap-0 hover:border-foreground/20 transition-colors">
                <div className="aspect-[4/3] bg-muted relative">
                  <MockPhoto seed={p.coverPhotoSeed} />
                  <div className="absolute top-3 left-3">
                    <PropertyStatusBadge status={p.status} />
                  </div>
                  <div className="absolute top-3 right-3 flex gap-1">
                    <MediaPill icon={CameraIcon} label={p.photoSeeds.length} />
                    {p.hasVideo && <MediaPill icon={FilmIcon} />}
                    {p.hasTour && <MediaPill icon={CompassIcon} />}
                    {p.hasFloorPlan && <MediaPill icon={LayersIcon} />}
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-medium truncate group-hover:underline underline-offset-4">
                        {p.address}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {p.city}, {p.state} {p.zip}
                      </p>
                    </div>
                    <p className="text-sm font-semibold tabular-nums shrink-0">
                      {formatCurrency(p.listPrice)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <BedDoubleIcon className="size-3" /> {p.beds}
                    </span>
                    <span className="flex items-center gap-1">
                      <BathIcon className="size-3" /> {p.baths}
                    </span>
                    <span className="flex items-center gap-1">
                      <RulerIcon className="size-3" />
                      {p.sqft.toLocaleString()} sqft
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t mt-2">
                    <p className="text-xs text-muted-foreground truncate">
                      Listed by {client?.name ?? "—"}
                    </p>
                    <Button
                      variant="ghost"
                      size="xs"
                      className="text-muted-foreground"
                      tabIndex={-1}
                    >
                      Open delivery
                      <ArrowRightIcon />
                    </Button>
                  </div>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function MediaPill({
  icon: Icon,
  label,
}: {
  icon: typeof CameraIcon;
  label?: number | string;
}) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-background/85 backdrop-blur px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset ring-border">
      <Icon className="size-3" />
      {label}
    </span>
  );
}
