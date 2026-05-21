"use client";

import { toast } from "sonner";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useCrm } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import {
  CameraIcon,
  CompassIcon,
  CrownIcon,
  FilmIcon,
  LayersIcon,
  MapIcon,
  PlayCircleIcon,
  PlusIcon,
  SparklesIcon,
} from "@/components/icons";
import type { LucideIcon } from "@/components/icons";
import type { ServiceCategory } from "@/lib/types";

const CATEGORY_ICON: Record<ServiceCategory, LucideIcon> = {
  photo: CameraIcon,
  twilight: CrownIcon,
  video: FilmIcon,
  aerial: CompassIcon,
  tour: MapIcon,
  floorplan: LayersIcon,
};

const CATEGORY_LABEL: Record<ServiceCategory, string> = {
  photo: "Photo",
  twilight: "Twilight",
  video: "Video",
  aerial: "Aerial",
  tour: "Virtual tour",
  floorplan: "Floor plan",
};

export default function ServicesPage() {
  const services = useCrm((s) => s.services);
  const toggle = useCrm((s) => s.toggleServiceActive);

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Services & pricing"
        description="The menu agents choose from when booking with your studio."
        actions={
          <Button
            onClick={() =>
              toast.info("Service editor not built yet in this preview.")
            }
          >
            <PlusIcon />
            New service
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => {
          const Icon = CATEGORY_ICON[s.category] ?? SparklesIcon;
          return (
            <Card
              key={s.id}
              className="p-5 gap-4 hover:border-foreground/20 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="size-10 rounded-md bg-muted grid place-items-center text-foreground">
                  <Icon className="size-4" />
                </div>
                <span className="text-[11px] uppercase tracking-wide text-muted-foreground">
                  {CATEGORY_LABEL[s.category]}
                </span>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-medium leading-snug">{s.name}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {s.description}
                </p>
              </div>
              <div className="flex items-end justify-between mt-1 pt-3 border-t">
                <div>
                  <p className="text-xl font-semibold tabular-nums">
                    {formatCurrency(s.price)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {s.duration} min
                  </p>
                </div>
                <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer">
                  <Switch
                    checked={s.active}
                    onCheckedChange={() => {
                      toggle(s.id);
                      toast.success(
                        s.active
                          ? `${s.name} disabled`
                          : `${s.name} enabled`,
                      );
                    }}
                  />
                  {s.active ? "Active" : "Off"}
                </label>
              </div>
            </Card>
          );
        })}

        <Card className="flex flex-col items-center justify-center gap-2 border-dashed text-muted-foreground p-8">
          <PlayCircleIcon className="size-6" />
          <p className="text-sm font-medium">Add a custom package</p>
          <p className="text-xs text-center max-w-[200px]">
            Bundle services into a fixed-price offering for repeat clients.
          </p>
        </Card>
      </div>
    </div>
  );
}
