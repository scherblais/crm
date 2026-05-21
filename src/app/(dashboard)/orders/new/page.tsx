"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { toast } from "sonner";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { useCrm } from "@/lib/store";
import { NOW } from "@/lib/mock";
import { cn, formatCurrency } from "@/lib/utils";
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckIcon,
  ChevronLeftIcon,
} from "@/components/icons";

const TIME_SLOTS = ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00"];

export default function NewOrderPage() {
  const router = useRouter();
  const clients = useCrm((s) => s.clients);
  const photographers = useCrm((s) => s.photographers);
  const services = useCrm((s) => s.services);
  const createOrder = useCrm((s) => s.createOrder);

  const [step, setStep] = useState(1);
  const [clientId, setClientId] = useState("");
  const [photographerId, setPhotographerId] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zip, setZip] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [date, setDate] = useState<Date | undefined>(() => {
    const d = new Date(NOW);
    d.setDate(d.getDate() + 3);
    return d;
  });
  const [time, setTime] = useState(TIME_SLOTS[1]);
  const [notes, setNotes] = useState("");

  const activeServices = services.filter((s) => s.active);

  const total = useMemo(
    () =>
      selectedServices.reduce(
        (sum, id) =>
          sum + (services.find((s) => s.id === id)?.price ?? 0),
        0,
      ),
    [selectedServices, services],
  );

  const duration = useMemo(
    () =>
      selectedServices.reduce(
        (sum, id) =>
          sum + (services.find((s) => s.id === id)?.duration ?? 0),
        0,
      ),
    [selectedServices, services],
  );

  const canContinue =
    (step === 1 && clientId && address && city && state) ||
    (step === 2 && selectedServices.length > 0 && date && time && photographerId) ||
    step === 3;

  const submit = () => {
    if (!date) return;
    const [h, m] = time.split(":").map(Number);
    const scheduled = new Date(date);
    scheduled.setHours(h, m, 0, 0);
    const order = createOrder({
      propertyId: `prop-tmp-${Date.now()}`,
      clientId,
      photographerId,
      serviceIds: selectedServices,
      status: "scheduled",
      scheduledAt: scheduled.toISOString(),
      durationMin: duration,
      total,
      notes,
    });
    toast.success(`Order #${order.number} created`);
    router.push(`/orders/${order.id}`);
  };

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title="New order"
        description="Book a shoot in three steps."
        actions={
          <Button variant="ghost" asChild>
            <Link href="/orders">
              <ChevronLeftIcon />
              Cancel
            </Link>
          </Button>
        }
      />

      <Stepper step={step} />

      {step === 1 && (
        <Card>
          <CardHeader className="border-b">
            <CardTitle>Property & client</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5 p-6">
            <div className="space-y-2">
              <Label>Listing agent</Label>
              <Select value={clientId} onValueChange={setClientId}>
                <SelectTrigger>
                  <SelectValue placeholder="Select an agent" />
                </SelectTrigger>
                <SelectContent>
                  {clients.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.name}{" "}
                      <span className="text-muted-foreground">
                        — {c.brokerage}
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="address">Street address</Label>
                <Input
                  id="address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="412 Oak Ridge Ln"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Austin"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-2 col-span-1">
                  <Label htmlFor="state">State</Label>
                  <Input
                    id="state"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    placeholder="TX"
                    maxLength={2}
                  />
                </div>
                <div className="space-y-2 col-span-2">
                  <Label htmlFor="zip">ZIP</Label>
                  <Input
                    id="zip"
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                    placeholder="78704"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <Card>
          <CardHeader className="border-b">
            <CardTitle>Services & schedule</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 p-6">
            <div className="space-y-2">
              <Label>Services</Label>
              <ul className="grid gap-2 sm:grid-cols-2">
                {activeServices.map((s) => {
                  const selected = selectedServices.includes(s.id);
                  return (
                    <li
                      key={s.id}
                      className={cn(
                        "flex items-start gap-3 rounded-lg border p-3 cursor-pointer transition-colors",
                        selected
                          ? "border-foreground bg-muted/40"
                          : "hover:border-foreground/30",
                      )}
                      onClick={() =>
                        setSelectedServices((prev) =>
                          prev.includes(s.id)
                            ? prev.filter((x) => x !== s.id)
                            : [...prev, s.id],
                        )
                      }
                    >
                      <Checkbox
                        checked={selected}
                        className="mt-0.5 pointer-events-none"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-medium truncate">
                            {s.name}
                          </p>
                          <p className="text-sm font-medium tabular-nums">
                            {formatCurrency(s.price)}
                          </p>
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">
                          {s.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Photographer</Label>
                <Select value={photographerId} onValueChange={setPhotographerId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Assign photographer" />
                  </SelectTrigger>
                  <SelectContent>
                    {photographers.map((p) => (
                      <SelectItem key={p.id} value={p.id}>
                        {p.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start font-normal"
                    >
                      <CalendarIcon />
                      {date ? format(date, "EEE, MMM d, yyyy") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      autoFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="space-y-2">
                <Label>Time</Label>
                <Select value={time} onValueChange={setTime}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {TIME_SLOTS.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Estimated duration</Label>
                <Input value={`${duration} min`} disabled readOnly />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes for photographer (optional)</Label>
              <Textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Lockbox code, pets to watch out for, key features…"
              />
            </div>
          </CardContent>
        </Card>
      )}

      {step === 3 && (
        <Card>
          <CardHeader className="border-b">
            <CardTitle>Review & confirm</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5 p-6 text-sm">
            <ReviewRow
              label="Client"
              value={clients.find((c) => c.id === clientId)?.name ?? "—"}
            />
            <ReviewRow
              label="Property"
              value={`${address}, ${city}, ${state} ${zip}`}
            />
            <ReviewRow
              label="When"
              value={
                date
                  ? `${format(date, "EEE, MMM d, yyyy")} at ${time}`
                  : "—"
              }
            />
            <ReviewRow
              label="Photographer"
              value={
                photographers.find((p) => p.id === photographerId)?.name ?? "—"
              }
            />
            <div>
              <p className="text-xs uppercase text-muted-foreground tracking-wide mb-2">
                Services
              </p>
              <ul className="space-y-1.5">
                {selectedServices.map((id) => {
                  const s = services.find((x) => x.id === id)!;
                  return (
                    <li key={id} className="flex justify-between">
                      <span>{s.name}</span>
                      <span className="tabular-nums">
                        {formatCurrency(s.price)}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="flex items-center justify-between border-t pt-4 text-base font-semibold">
              <span>Total</span>
              <span className="tabular-nums">{formatCurrency(total)}</span>
            </div>
            {notes && (
              <div>
                <p className="text-xs uppercase text-muted-foreground tracking-wide mb-1">
                  Notes
                </p>
                <p className="text-sm">{notes}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      <div className="flex items-center justify-between mt-6">
        <Button
          variant="ghost"
          disabled={step === 1}
          onClick={() => setStep((s) => Math.max(1, s - 1))}
        >
          <ChevronLeftIcon />
          Back
        </Button>
        {step < 3 ? (
          <Button
            disabled={!canContinue}
            onClick={() => setStep((s) => s + 1)}
          >
            Continue
            <ArrowRightIcon />
          </Button>
        ) : (
          <Button onClick={submit}>
            <CheckIcon />
            Create order
          </Button>
        )}
      </div>
    </div>
  );
}

function Stepper({ step }: { step: number }) {
  const steps = ["Property & client", "Services & schedule", "Review"];
  return (
    <ol className="flex items-center gap-2 mb-6">
      {steps.map((label, i) => {
        const n = i + 1;
        const done = n < step;
        const active = n === step;
        return (
          <li key={label} className="flex items-center gap-2 flex-1">
            <div
              className={cn(
                "flex size-6 items-center justify-center rounded-full text-xs font-medium ring-1 ring-inset",
                done && "bg-foreground text-background ring-foreground",
                active &&
                  "bg-foreground text-background ring-foreground",
                !done && !active &&
                  "bg-muted text-muted-foreground ring-border",
              )}
            >
              {done ? <CheckIcon className="size-3" /> : n}
            </div>
            <span
              className={cn(
                "text-xs sm:text-sm",
                active ? "font-medium" : "text-muted-foreground",
              )}
            >
              {label}
            </span>
            {i < steps.length - 1 && (
              <span
                className={cn(
                  "hidden sm:block h-px flex-1 min-w-3",
                  done ? "bg-foreground" : "bg-border",
                )}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}

function ReviewRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-xs uppercase text-muted-foreground tracking-wide">
        {label}
      </p>
      <p className="text-sm">{value}</p>
    </div>
  );
}
