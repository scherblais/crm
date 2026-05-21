"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfWeek,
  subMonths,
} from "date-fns";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { OrderStatusBadge } from "@/components/status-badge";
import { useCrm } from "@/lib/store";
import { NOW } from "@/lib/mock";
import { cn } from "@/lib/utils";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PlusIcon,
} from "@/components/icons";
import type { Order } from "@/lib/types";

const STATUS_DOT: Record<string, string> = {
  pending: "bg-amber-500",
  scheduled: "bg-blue-500",
  shooting: "bg-violet-500",
  editing: "bg-fuchsia-500",
  delivered: "bg-emerald-500",
  paid: "bg-zinc-900 dark:bg-zinc-200",
};

export default function CalendarPage() {
  const orders = useCrm((s) => s.orders);
  const getProperty = useCrm((s) => s.getProperty);

  const [month, setMonth] = useState<Date>(startOfMonth(NOW));

  const grid = useMemo(() => {
    const start = startOfWeek(startOfMonth(month), { weekStartsOn: 0 });
    const end = endOfWeek(endOfMonth(month), { weekStartsOn: 0 });
    return eachDayOfInterval({ start, end });
  }, [month]);

  const ordersByDay = useMemo(() => {
    const map = new Map<string, Order[]>();
    orders.forEach((o) => {
      const key = format(new Date(o.scheduledAt), "yyyy-MM-dd");
      const arr = map.get(key) ?? [];
      arr.push(o);
      map.set(key, arr);
    });
    return map;
  }, [orders]);

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Calendar"
        description="All scheduled shoots across the studio."
        actions={
          <>
            <Button variant="outline" onClick={() => setMonth(startOfMonth(NOW))}>
              Today
            </Button>
            <Button asChild>
              <Link href="/orders/new">
                <PlusIcon />
                New order
              </Link>
            </Button>
          </>
        }
      />

      <Card className="overflow-hidden">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => setMonth((m) => subMonths(m, 1))}
              aria-label="Previous month"
            >
              <ChevronLeftIcon className="size-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => setMonth((m) => addMonths(m, 1))}
              aria-label="Next month"
            >
              <ChevronRightIcon className="size-4" />
            </Button>
            <p className="ml-2 text-sm font-medium">
              {format(month, "MMMM yyyy")}
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-3 text-xs text-muted-foreground">
            {Object.entries(STATUS_DOT).map(([k, c]) => (
              <span key={k} className="flex items-center gap-1.5 capitalize">
                <span className={cn("size-2 rounded-full", c)} />
                {k}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-7 border-b text-xs text-muted-foreground bg-muted/30">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className="px-2 py-2 font-medium">
              {d}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 grid-rows-6 min-h-[640px]">
          {grid.map((day, i) => {
            const key = format(day, "yyyy-MM-dd");
            const dayOrders = ordersByDay.get(key) ?? [];
            const outOfMonth = !isSameMonth(day, month);
            const isToday = isSameDay(day, NOW);
            return (
              <div
                key={i}
                className={cn(
                  "border-r border-b last:border-r-0 p-1.5 min-h-[110px] flex flex-col gap-1",
                  outOfMonth && "bg-muted/30 text-muted-foreground/60",
                  i % 7 === 6 && "border-r-0",
                )}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "inline-flex size-6 items-center justify-center text-xs font-medium rounded-full",
                      isToday && "bg-foreground text-background",
                    )}
                  >
                    {format(day, "d")}
                  </span>
                  {dayOrders.length > 0 && (
                    <span className="text-[10px] text-muted-foreground">
                      {dayOrders.length}
                    </span>
                  )}
                </div>
                <div className="space-y-1 overflow-hidden flex-1">
                  {dayOrders.slice(0, 3).map((o) => {
                    const property = getProperty(o.propertyId);
                    return (
                      <Link
                        key={o.id}
                        href={`/orders/${o.id}`}
                        className="flex items-center gap-1.5 rounded-md bg-muted hover:bg-muted/60 px-1.5 py-1 text-xs truncate"
                      >
                        <span
                          className={cn(
                            "size-1.5 rounded-full shrink-0",
                            STATUS_DOT[o.status],
                          )}
                        />
                        <span className="font-medium tabular-nums">
                          {format(new Date(o.scheduledAt), "h:mm")}
                        </span>
                        <span className="truncate text-muted-foreground">
                          {property?.address}
                        </span>
                      </Link>
                    );
                  })}
                  {dayOrders.length > 3 && (
                    <p className="text-[10px] text-muted-foreground pl-1">
                      +{dayOrders.length - 3} more
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <Card className="mt-6">
        <div className="border-b p-4">
          <p className="text-sm font-medium">Upcoming this week</p>
        </div>
        <ul className="divide-y">
          {orders
            .filter((o) => {
              const d = new Date(o.scheduledAt);
              const week = new Date(NOW);
              week.setDate(week.getDate() + 7);
              return d >= NOW && d <= week;
            })
            .slice(0, 6)
            .map((o) => {
              const p = getProperty(o.propertyId);
              return (
                <li key={o.id}>
                  <Link
                    href={`/orders/${o.id}`}
                    className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-muted/40"
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-center w-14 shrink-0">
                        <p className="text-[10px] uppercase text-muted-foreground">
                          {format(new Date(o.scheduledAt), "EEE")}
                        </p>
                        <p className="text-base font-semibold">
                          {format(new Date(o.scheduledAt), "d")}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-medium">{p?.address}</p>
                        <p className="text-xs text-muted-foreground">
                          {format(new Date(o.scheduledAt), "h:mm a")} ·{" "}
                          {o.durationMin} min
                        </p>
                      </div>
                    </div>
                    <OrderStatusBadge status={o.status} />
                  </Link>
                </li>
              );
            })}
        </ul>
      </Card>
    </div>
  );
}
