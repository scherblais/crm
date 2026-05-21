"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { format } from "date-fns";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { OrderStatusBadge } from "@/components/status-badge";
import { AgentCell } from "@/components/agent-cell";
import { useCrm } from "@/lib/store";
import { ORDER_STATUSES, ORDER_STATUS_LABEL } from "@/lib/types";
import type { OrderStatus } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { PlusIcon, SearchIcon } from "@/components/icons";

type StatusFilter = "all" | OrderStatus;

export default function OrdersPage() {
  const orders = useCrm((s) => s.orders);
  const services = useCrm((s) => s.services);
  const getClient = useCrm((s) => s.getClient);
  const getProperty = useCrm((s) => s.getProperty);
  const getPhotographer = useCrm((s) => s.getPhotographer);

  const [filter, setFilter] = useState<StatusFilter>("all");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    let list = orders;
    if (filter !== "all") list = list.filter((o) => o.status === filter);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((o) => {
        const c = getClient(o.clientId);
        const p = getProperty(o.propertyId);
        return (
          String(o.number).includes(q) ||
          c?.name.toLowerCase().includes(q) ||
          p?.address.toLowerCase().includes(q) ||
          p?.city.toLowerCase().includes(q)
        );
      });
    }
    return list;
  }, [orders, filter, search, getClient, getProperty]);

  const counts = useMemo(() => {
    const m: Record<StatusFilter, number> = { all: orders.length } as Record<
      StatusFilter,
      number
    >;
    ORDER_STATUSES.forEach((s) => {
      m[s] = orders.filter((o) => o.status === s).length;
    });
    return m;
  }, [orders]);

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Orders"
        description="All photography orders across your studio."
        actions={
          <Button asChild>
            <Link href="/orders/new">
              <PlusIcon />
              New order
            </Link>
          </Button>
        }
      />

      <Card>
        <div className="flex flex-col gap-3 border-b p-3 sm:flex-row sm:items-center sm:justify-between">
          <Tabs
            value={filter}
            onValueChange={(v) => setFilter(v as StatusFilter)}
          >
            <TabsList className="w-full sm:w-auto overflow-x-auto">
              <TabsTrigger value="all">
                All{" "}
                <span className="ml-1.5 text-xs text-muted-foreground">
                  {counts.all}
                </span>
              </TabsTrigger>
              {ORDER_STATUSES.map((s) => (
                <TabsTrigger key={s} value={s}>
                  {ORDER_STATUS_LABEL[s]}{" "}
                  <span className="ml-1.5 text-xs text-muted-foreground">
                    {counts[s]}
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <div className="relative w-full sm:w-72">
            <SearchIcon className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter orders…"
              className="pl-8"
            />
          </div>
        </div>

        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-xs text-muted-foreground border-b">
              <tr>
                <th className="text-left font-medium px-6 py-2.5">Order</th>
                <th className="text-left font-medium px-3 py-2.5">Agent</th>
                <th className="text-left font-medium px-3 py-2.5">Services</th>
                <th className="text-left font-medium px-3 py-2.5 hidden lg:table-cell">
                  Photographer
                </th>
                <th className="text-left font-medium px-3 py-2.5 hidden md:table-cell">
                  Scheduled
                </th>
                <th className="text-left font-medium px-3 py-2.5">Status</th>
                <th className="text-right font-medium px-6 py-2.5">Price</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o) => {
                const property = getProperty(o.propertyId);
                const client = getClient(o.clientId);
                const pg = getPhotographer(o.photographerId);
                if (!client) return null;
                const orderServices = o.serviceIds
                  .map((id) => services.find((s) => s.id === id))
                  .filter(Boolean);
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
                    <td className="px-3 py-3 align-middle">
                      <div className="flex flex-wrap gap-1 max-w-[220px]">
                        {orderServices.slice(0, 2).map((s) => (
                          <span
                            key={s!.id}
                            className="inline-flex rounded-md bg-muted px-1.5 py-0.5 text-xs"
                          >
                            {s!.name}
                          </span>
                        ))}
                        {orderServices.length > 2 && (
                          <span className="inline-flex rounded-md bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
                            +{orderServices.length - 2}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-3 py-3 align-middle text-sm text-muted-foreground hidden lg:table-cell">
                      {pg?.name}
                    </td>
                    <td className="px-3 py-3 align-middle text-muted-foreground hidden md:table-cell">
                      {format(new Date(o.scheduledAt), "MMM d, h:mm a")}
                    </td>
                    <td className="px-3 py-3 align-middle">
                      <OrderStatusBadge status={o.status} />
                    </td>
                    <td className="px-6 py-3 align-middle text-right font-medium tabular-nums">
                      {formatCurrency(o.total)}
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center text-sm py-12 text-muted-foreground">
                    No orders match this filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
