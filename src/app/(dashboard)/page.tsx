"use client";

import Link from "next/link";
import { format, isToday, startOfMonth, isWithinInterval } from "date-fns";
import { PageHeader } from "@/components/page-header";
import { KpiCard } from "@/components/kpi-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { OrderStatusBadge } from "@/components/status-badge";
import { AgentCell } from "@/components/agent-cell";
import { useCrm } from "@/lib/store";
import { NOW } from "@/lib/mock";
import { formatCurrency, formatCompactCurrency } from "@/lib/utils";
import {
  ArrowRightIcon,
  ClockIcon,
  PlusIcon,
  CheckCircle2Icon,
  CalendarIcon,
  CameraIcon,
  ReceiptIcon,
  SparklesIcon,
} from "@/components/icons";

function ActorIcon({ kind }: { kind: string }) {
  const cls =
    "size-7 rounded-full grid place-items-center text-foreground/80 bg-muted ring-1 ring-inset ring-border";
  if (kind === "paid")
    return (
      <div className={cls}>
        <ReceiptIcon className="size-3.5" />
      </div>
    );
  if (kind === "delivered")
    return (
      <div className={cls}>
        <CheckCircle2Icon className="size-3.5" />
      </div>
    );
  if (kind === "scheduled")
    return (
      <div className={cls}>
        <CalendarIcon className="size-3.5" />
      </div>
    );
  if (kind === "shot_complete")
    return (
      <div className={cls}>
        <CameraIcon className="size-3.5" />
      </div>
    );
  return (
    <div className={cls}>
      <SparklesIcon className="size-3.5" />
    </div>
  );
}

function activityText(kind: string) {
  switch (kind) {
    case "paid":
      return "paid the invoice for";
    case "delivered":
      return "delivered media for";
    case "scheduled":
      return "scheduled";
    case "shot_complete":
      return "completed the shoot at";
    default:
      return "placed";
  }
}

export default function DashboardPage() {
  const orders = useCrm((s) => s.orders);
  const invoices = useCrm((s) => s.invoices);
  const activity = useCrm((s) => s.activity);
  const getClient = useCrm((s) => s.getClient);
  const getProperty = useCrm((s) => s.getProperty);
  const getPhotographer = useCrm((s) => s.getPhotographer);

  const startMonth = startOfMonth(NOW);
  const revenueMtd = invoices
    .filter((i) => {
      if (i.status !== "paid" || !i.paidAt) return false;
      return new Date(i.paidAt) >= startMonth;
    })
    .reduce((s, i) => s + i.amount, 0);

  const todaysJobs = orders.filter((o) => isToday(new Date(o.scheduledAt)));

  const weekEnd = new Date(NOW);
  weekEnd.setDate(weekEnd.getDate() + 7);
  const jobsThisWeek = orders.filter((o) => {
    const d = new Date(o.scheduledAt);
    return isWithinInterval(d, { start: NOW, end: weekEnd });
  }).length;

  const pendingDeliveries = orders.filter(
    (o) => o.status === "editing" || o.status === "shooting",
  ).length;
  const activeOrders = orders.filter(
    (o) =>
      o.status !== "paid" && o.status !== "delivered" && o.status !== "pending",
  ).length;

  const recentOrders = orders.slice(0, 6);

  const agentRevenue = new Map<string, number>();
  invoices
    .filter((i) => i.status === "paid")
    .forEach((i) => {
      agentRevenue.set(i.clientId, (agentRevenue.get(i.clientId) ?? 0) + i.amount);
    });
  const topAgents = [...agentRevenue.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Good morning, Pat"
        description={`Here's what's on the books at Aperture today — ${format(NOW, "EEEE, MMMM d")}.`}
        actions={
          <>
            <Button asChild variant="outline">
              <Link href="/calendar">
                <CalendarIcon />
                Open calendar
              </Link>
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

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Revenue (MTD)"
          value={formatCompactCurrency(revenueMtd)}
          delta={12}
          hint={`${formatCurrency(revenueMtd)} from paid invoices`}
          trend={[4, 7, 6, 9, 11, 10, 13]}
        />
        <KpiCard
          label="Jobs this week"
          value={String(jobsThisWeek)}
          delta={3}
          hint={`${todaysJobs.length} scheduled today`}
          trend={[3, 4, 3, 5, 7, 6, 8]}
        />
        <KpiCard
          label="Pending delivery"
          value={String(pendingDeliveries)}
          delta={-8}
          hint="Awaiting edit or upload"
          trend={[7, 6, 8, 7, 5, 6, 4]}
        />
        <KpiCard
          label="Active orders"
          value={String(activeOrders)}
          delta={5}
          hint="Scheduled · shooting · editing"
          trend={[12, 14, 13, 16, 18, 17, 19]}
        />
      </div>

      <div className="grid gap-4 mt-6 lg:grid-cols-3 items-start">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between border-b">
            <CardTitle>Today&apos;s schedule</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/calendar">
                View calendar
                <ArrowRightIcon />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            {todaysJobs.length === 0 ? (
              <div className="py-12 text-center text-sm text-muted-foreground">
                No shoots scheduled today.
              </div>
            ) : (
              <ul className="divide-y">
                {todaysJobs
                  .sort(
                    (a, b) =>
                      new Date(a.scheduledAt).getTime() -
                      new Date(b.scheduledAt).getTime(),
                  )
                  .map((o) => {
                    const property = getProperty(o.propertyId);
                    const client = getClient(o.clientId);
                    const pg = getPhotographer(o.photographerId);
                    return (
                      <li key={o.id} className="px-6 py-3.5">
                        <Link
                          href={`/orders/${o.id}`}
                          className="group flex items-center gap-4"
                        >
                          <div className="flex flex-col items-center w-14 shrink-0 rounded-md bg-muted py-1.5">
                            <ClockIcon className="size-3 text-muted-foreground" />
                            <p className="text-xs font-medium mt-0.5">
                              {format(new Date(o.scheduledAt), "h:mm")}
                            </p>
                            <p className="text-[10px] text-muted-foreground uppercase">
                              {format(new Date(o.scheduledAt), "a")}
                            </p>
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium truncate group-hover:underline underline-offset-4">
                              {property?.address}
                            </p>
                            <p className="text-xs text-muted-foreground truncate">
                              {client?.name} · {pg?.name} · {o.durationMin}min
                            </p>
                          </div>
                          <OrderStatusBadge status={o.status} />
                        </Link>
                      </li>
                    );
                  })}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b">
            <CardTitle>Recent activity</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <ul className="divide-y max-h-[420px] overflow-y-auto">
              {activity.slice(0, 8).map((a) => {
                const order = orders.find((o) => o.id === a.orderId);
                const property = order ? getProperty(order.propertyId) : null;
                return (
                  <li key={a.id} className="flex items-start gap-3 px-5 py-3">
                    <ActorIcon kind={a.kind} />
                    <div className="min-w-0 flex-1 text-sm">
                      <p className="leading-snug">
                        <span className="font-medium">{a.actorName}</span>
                        <span className="text-muted-foreground">
                          {" "}
                          {activityText(a.kind)}{" "}
                        </span>
                        <Link
                          href={`/orders/${a.orderId}`}
                          className="font-medium hover:underline underline-offset-4"
                        >
                          {property?.address ?? `#${order?.number ?? ""}`}
                        </Link>
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {format(new Date(a.at), "MMM d, h:mm a")}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 mt-6 lg:grid-cols-3 items-start">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between border-b">
            <CardTitle>Recent orders</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/orders">
                View all
                <ArrowRightIcon />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead className="text-xs text-muted-foreground border-b">
                <tr>
                  <th className="text-left font-medium px-6 py-2.5">Order</th>
                  <th className="text-left font-medium px-3 py-2.5">Agent</th>
                  <th className="text-left font-medium px-3 py-2.5 hidden md:table-cell">
                    Scheduled
                  </th>
                  <th className="text-left font-medium px-3 py-2.5">Status</th>
                  <th className="text-right font-medium px-6 py-2.5">Price</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((o) => {
                  const property = getProperty(o.propertyId);
                  const client = getClient(o.clientId);
                  if (!client) return null;
                  return (
                    <tr
                      key={o.id}
                      className="border-b last:border-0 hover:bg-muted/40"
                    >
                      <td className="px-6 py-3 align-middle">
                        <Link
                          href={`/orders/${o.id}`}
                          className="font-medium hover:underline underline-offset-4"
                        >
                          <span className="text-muted-foreground">
                            #{o.number}
                          </span>{" "}
                          {property?.address}
                        </Link>
                        <p className="text-xs text-muted-foreground">
                          {property?.city}, {property?.state}
                        </p>
                      </td>
                      <td className="px-3 py-3 align-middle">
                        <AgentCell client={client} />
                      </td>
                      <td className="px-3 py-3 align-middle text-muted-foreground hidden md:table-cell">
                        {format(new Date(o.scheduledAt), "MMM d, h:mm a")}
                      </td>
                      <td className="px-3 py-3 align-middle">
                        <OrderStatusBadge status={o.status} />
                      </td>
                      <td className="px-6 py-3 align-middle text-right font-medium">
                        {formatCurrency(o.total)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b">
            <CardTitle>Top agents</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <ul className="divide-y">
              {topAgents.map(([clientId, total], i) => {
                const client = getClient(clientId);
                if (!client) return null;
                return (
                  <li
                    key={clientId}
                    className="flex items-center gap-3 px-5 py-3"
                  >
                    <span className="text-xs font-medium text-muted-foreground w-3">
                      {i + 1}
                    </span>
                    <Link
                      href={`/clients/${clientId}`}
                      className="min-w-0 flex-1"
                    >
                      <AgentCell client={client} />
                    </Link>
                    <p className="text-sm font-medium tabular-nums">
                      {formatCompactCurrency(total)}
                    </p>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
