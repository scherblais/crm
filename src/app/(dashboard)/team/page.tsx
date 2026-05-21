"use client";

import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MockAvatar } from "@/components/mock-photo";
import { useCrm } from "@/lib/store";
import { CameraIcon, MailIcon, PhoneIcon, PlusIcon } from "@/components/icons";

const SPECIALTY_LABEL: Record<string, string> = {
  photo: "Photo",
  twilight: "Twilight",
  video: "Video",
  aerial: "Aerial",
  tour: "Virtual tour",
  floorplan: "Floor plan",
};

export default function TeamPage() {
  const photographers = useCrm((s) => s.photographers);
  const orders = useCrm((s) => s.orders);

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        title="Photographers"
        description="Your studio team and their specialties."
        actions={
          <Button disabled>
            <PlusIcon />
            Invite photographer
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {photographers.map((p) => {
          const workload = orders.filter(
            (o) =>
              o.photographerId === p.id &&
              (o.status === "scheduled" || o.status === "shooting"),
          ).length;
          return (
            <Card key={p.id} className="p-5 gap-4">
              <div className="flex items-center gap-3">
                <MockAvatar
                  seed={p.avatarSeed}
                  name={p.name}
                  size={48}
                  className="rounded-full"
                />
                <div className="min-w-0">
                  <p className="font-medium">{p.name}</p>
                  <p className="text-xs text-muted-foreground capitalize">
                    {p.specialties
                      .map((s) => SPECIALTY_LABEL[s] ?? s)
                      .join(" · ")}
                  </p>
                </div>
              </div>
              <div className="space-y-1 text-xs text-muted-foreground">
                <p className="flex items-center gap-1.5">
                  <MailIcon className="size-3" />
                  {p.email}
                </p>
                <p className="flex items-center gap-1.5">
                  <PhoneIcon className="size-3" />
                  {p.phone}
                </p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t">
                <span className="text-xs text-muted-foreground">
                  In-flight workload
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium">
                  <CameraIcon className="size-3.5" />
                  {workload}
                </span>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
