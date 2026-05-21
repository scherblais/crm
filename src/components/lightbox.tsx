"use client";

import { useEffect } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { MockPhoto } from "@/components/mock-photo";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  DownloadIcon,
} from "@/components/icons";

interface LightboxProps {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  seeds: number[];
  index: number;
  onIndexChange: (i: number) => void;
}

export function Lightbox({
  open,
  onOpenChange,
  seeds,
  index,
  onIndexChange,
}: LightboxProps) {
  const prev = () => onIndexChange((index - 1 + seeds.length) % seeds.length);
  const next = () => onIndexChange((index + 1) % seeds.length);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton
        className="max-w-5xl p-0 overflow-hidden gap-0 bg-background"
      >
        <DialogTitle className="sr-only">Photo viewer</DialogTitle>
        <div className="relative aspect-[4/3] bg-muted">
          <MockPhoto seed={seeds[index]} />
          <Button
            variant="outline"
            size="icon"
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur"
            onClick={prev}
            aria-label="Previous"
          >
            <ChevronLeftIcon />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur"
            onClick={next}
            aria-label="Next"
          >
            <ChevronRightIcon />
          </Button>
        </div>
        <div className="flex items-center justify-between border-t px-4 py-3 text-sm">
          <p className="text-muted-foreground">
            {index + 1} of {seeds.length}
          </p>
          <Button variant="ghost" size="sm">
            <DownloadIcon />
            Download original
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
