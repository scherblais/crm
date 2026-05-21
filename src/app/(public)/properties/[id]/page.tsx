"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MockPhoto, MockAvatar } from "@/components/mock-photo";
import { Lightbox } from "@/components/lightbox";
import { useCrm } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import {
  AperturIcon,
  ArrowRightIcon,
  BathIcon,
  BedDoubleIcon,
  CameraIcon,
  CompassIcon,
  DownloadIcon,
  FilmIcon,
  LayersIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  PlayCircleIcon,
  RulerIcon,
  ChevronLeftIcon,
} from "@/components/icons";

export default function PropertyDeliveryPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const property = useCrm((s) => s.getProperty(params.id));
  const getClient = useCrm((s) => s.getClient);

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(0);

  if (!property) {
    return (
      <div className="text-center py-24">
        <h1 className="text-2xl font-semibold">Property not found</h1>
        <Button className="mt-4" onClick={() => router.push("/properties")}>
          Back to properties
        </Button>
      </div>
    );
  }

  const client = getClient(property.clientId);
  const photos = property.photoSeeds;

  return (
    <div>
      <header className="sticky top-0 z-20 flex items-center justify-between border-b bg-background/80 px-4 py-3 backdrop-blur lg:px-8">
        <div className="flex items-center gap-2">
          <div className="size-7 rounded-md bg-foreground text-background grid place-items-center">
            <AperturIcon className="size-3.5" />
          </div>
          <p className="text-sm font-semibold">Aperture</p>
          <p className="hidden sm:inline text-xs text-muted-foreground ml-2">
            · Property delivery
          </p>
        </div>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/properties">
            <ChevronLeftIcon />
            Back to studio
          </Link>
        </Button>
      </header>

      <section className="relative h-[420px] sm:h-[560px] overflow-hidden">
        <MockPhoto seed={property.coverPhotoSeed} scene="exterior" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-10 text-white">
          <p className="text-sm uppercase tracking-wider opacity-80 mb-2">
            Now showing
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight max-w-3xl">
            {property.address}
          </h1>
          <p className="text-sm sm:text-base opacity-80 mt-2 flex items-center gap-1.5">
            <MapPinIcon className="size-4" />
            {property.city}, {property.state} {property.zip}
          </p>
          <div className="flex flex-wrap items-center gap-4 mt-5 text-sm">
            <span className="flex items-center gap-1.5">
              <BedDoubleIcon className="size-4" /> {property.beds} bedrooms
            </span>
            <span className="flex items-center gap-1.5">
              <BathIcon className="size-4" /> {property.baths} bathrooms
            </span>
            <span className="flex items-center gap-1.5">
              <RulerIcon className="size-4" />
              {property.sqft.toLocaleString()} sqft
            </span>
            <span className="font-semibold">
              {formatCurrency(property.listPrice)}
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8 lg:px-8 lg:py-12 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-10">
          <section>
            <SectionHeading
              title="Photo gallery"
              hint={`${photos.length} photos · delivered ${formatRelativeShort(property.createdAt)}`}
              action={
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    toast.success("Downloading ZIP of all originals (mock)")
                  }
                >
                  <DownloadIcon />
                  Download all
                </Button>
              }
            />
            <div className="grid gap-2 grid-cols-2 sm:grid-cols-3 md:grid-cols-4">
              {photos.map((seed, i) => (
                <button
                  key={seed + i}
                  onClick={() => {
                    setLightboxIdx(i);
                    setLightboxOpen(true);
                  }}
                  className="group aspect-[4/3] overflow-hidden rounded-md bg-muted relative outline-none focus-visible:ring-2 ring-ring"
                >
                  <MockPhoto seed={seed + i} />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors" />
                </button>
              ))}
            </div>
          </section>

          {property.hasVideo && (
            <section>
              <SectionHeading
                title="Branded video tour"
                action={
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toast.success("Video link copied (mock)")}
                  >
                    Copy link
                  </Button>
                }
              />
              <Card className="aspect-video overflow-hidden p-0 gap-0 relative">
                <MockPhoto seed={property.coverPhotoSeed + 1} scene="living" />
                <div className="absolute inset-0 grid place-items-center bg-black/20">
                  <div className="size-16 rounded-full bg-background/90 grid place-items-center shadow-lg">
                    <PlayCircleIcon className="size-8" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
                  <p className="text-sm font-medium">
                    {property.address} · Cinematic walkthrough
                  </p>
                  <p className="text-xs opacity-80">1:14 · 4K · Music by Aperture</p>
                </div>
              </Card>
            </section>
          )}

          {property.hasTour && (
            <section>
              <SectionHeading title="3D virtual tour" />
              <Card className="aspect-[16/10] overflow-hidden p-0 relative bg-muted">
                <MockPhoto seed={property.coverPhotoSeed + 7} scene="bedroom" />
                <div className="absolute inset-0 grid place-items-center bg-black/30">
                  <div className="text-center text-white space-y-2">
                    <CompassIcon className="size-10 mx-auto" />
                    <p className="font-medium">Launch interactive 3D tour</p>
                    <p className="text-xs opacity-80">
                      Powered by Matterport · hosted for 12 months
                    </p>
                    <Button variant="secondary" size="sm" className="mt-2">
                      Open tour
                    </Button>
                  </div>
                </div>
              </Card>
            </section>
          )}

          {property.hasFloorPlan && (
            <section>
              <SectionHeading
                title="Floor plan"
                action={
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      toast.success("PDF floor plan download started (mock)")
                    }
                  >
                    <DownloadIcon />
                    Download PDF
                  </Button>
                }
              />
              <Card className="p-6">
                <svg
                  viewBox="0 0 600 360"
                  className="w-full h-auto"
                  aria-hidden
                >
                  <rect width="600" height="360" fill="white" />
                  <rect
                    x="40"
                    y="40"
                    width="520"
                    height="280"
                    fill="none"
                    stroke="black"
                    strokeWidth="3"
                  />
                  <line x1="280" y1="40" x2="280" y2="200" stroke="black" strokeWidth="3" />
                  <line x1="40" y1="200" x2="560" y2="200" stroke="black" strokeWidth="3" />
                  <line x1="420" y1="200" x2="420" y2="320" stroke="black" strokeWidth="3" />
                  <text x="120" y="120" fontSize="14" fontFamily="system-ui">
                    Living
                  </text>
                  <text x="370" y="120" fontSize="14" fontFamily="system-ui">
                    Kitchen
                  </text>
                  <text x="140" y="270" fontSize="14" fontFamily="system-ui">
                    Primary suite
                  </text>
                  <text x="460" y="270" fontSize="14" fontFamily="system-ui">
                    Bed 2
                  </text>
                  <line
                    x1="160"
                    y1="200"
                    x2="200"
                    y2="200"
                    stroke="white"
                    strokeWidth="3"
                  />
                  <line
                    x1="380"
                    y1="200"
                    x2="420"
                    y2="200"
                    stroke="white"
                    strokeWidth="3"
                  />
                </svg>
              </Card>
            </section>
          )}
        </div>

        <aside className="space-y-4">
          {client && (
            <Card className="p-5 sticky top-20 space-y-4">
              <div className="flex items-center gap-3">
                <MockAvatar
                  seed={client.avatarSeed}
                  name={client.name}
                  size={56}
                  className="rounded-full"
                />
                <div>
                  <p className="text-xs uppercase text-muted-foreground tracking-wide">
                    Listed by
                  </p>
                  <p className="font-medium">{client.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {client.brokerage}
                  </p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <a
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
                  href={`mailto:${client.email}`}
                >
                  <MailIcon className="size-3.5" />
                  {client.email}
                </a>
                <p className="flex items-center gap-2 text-muted-foreground">
                  <PhoneIcon className="size-3.5" />
                  {client.phone}
                </p>
              </div>
              <Button className="w-full">
                Contact agent
                <ArrowRightIcon />
              </Button>
            </Card>
          )}

          <Card className="p-5 space-y-3">
            <p className="text-sm font-medium">Quick downloads</p>
            <ul className="space-y-1 text-sm">
              <DownloadRow icon={CameraIcon} label="Web-ready photos (.zip)" />
              <DownloadRow icon={CameraIcon} label="Print-ready photos (.zip)" />
              {property.hasVideo && (
                <DownloadRow icon={FilmIcon} label="Branded video (.mp4)" />
              )}
              {property.hasFloorPlan && (
                <DownloadRow icon={LayersIcon} label="Floor plan (.pdf)" />
              )}
            </ul>
          </Card>
        </aside>
      </div>

      <footer className="border-t mt-8 py-6 text-center text-xs text-muted-foreground">
        Captured & delivered by Aperture Photo Studio ·{" "}
        <Link href="/" className="underline">
          Studio dashboard
        </Link>
      </footer>

      <Lightbox
        open={lightboxOpen}
        onOpenChange={setLightboxOpen}
        seeds={photos}
        index={lightboxIdx}
        onIndexChange={setLightboxIdx}
      />
    </div>
  );
}

function SectionHeading({
  title,
  hint,
  action,
}: {
  title: string;
  hint?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-end justify-between gap-3 mb-4">
      <div className="space-y-0.5">
        <h2 className="text-xl font-semibold">{title}</h2>
        {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      </div>
      {action}
    </div>
  );
}

function DownloadRow({
  icon: Icon,
  label,
}: {
  icon: typeof CameraIcon;
  label: string;
}) {
  return (
    <li>
      <button
        className="w-full flex items-center justify-between gap-2 py-1.5 px-2 rounded-md hover:bg-muted text-left"
        onClick={() => toast.success(`${label} download started (mock)`)}
      >
        <span className="flex items-center gap-2">
          <Icon className="size-3.5 text-muted-foreground" />
          <span>{label}</span>
        </span>
        <DownloadIcon className="size-3.5 text-muted-foreground" />
      </button>
    </li>
  );
}

function formatRelativeShort(iso: string) {
  const d = new Date(iso);
  const diff = Date.now() - d.getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days} days ago`;
  if (days < 365) return `${Math.floor(days / 30)} months ago`;
  return `${Math.floor(days / 365)} years ago`;
}
