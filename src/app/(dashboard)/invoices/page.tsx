"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { format } from "date-fns";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { KpiCard } from "@/components/kpi-card";
import { InvoiceStatusBadge } from "@/components/status-badge";
import { AgentCell } from "@/components/agent-cell";
import { useCrm } from "@/lib/store";
import type { InvoiceStatus } from "@/lib/types";
import { formatCompactCurrency, formatCurrency } from "@/lib/utils";

type StatusFilter = "all" | InvoiceStatus;

export default function InvoicesPage() {
  const invoices = useCrm((s) => s.invoices);
  const getClient = useCrm((s) => s.getClient);
  const getOrder = useCrm((s) => s.getOrder);
  const [filter, setFilter] = useState<StatusFilter>("all");

  const filtered = useMemo(
    () => (filter === "all" ? invoices : invoices.filter((i) => i.status === filter)),
    [invoices, filter],
  );

  const totals = useMemo(() => {
    const paid = invoices.filter((i) => i.status === "paid");
    const outstanding = invoices.filter(
      (i) => i.status === "sent" || i.status === "overdue",
    );
    const overdue = invoices.filter((i) => i.status === "overdue");
    return {
      paid: paid.reduce((s, i) => s + i.amount, 0),
      outstanding: outstanding.reduce((s, i) => s + i.amount, 0),
      overdue: overdue.reduce((s, i) => s + i.amount, 0),
      overdueCount: overdue.length,
    };
  }, [invoices]);

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Invoices"
        description="Billing tied to your orders."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <KpiCard
          label="Paid (lifetime)"
          value={formatCompactCurrency(totals.paid)}
          hint="From settled invoices"
        />
        <KpiCard
          label="Outstanding"
          value={formatCompactCurrency(totals.outstanding)}
          hint="Sent and not yet paid"
        />
        <KpiCard
          label="Overdue"
          value={formatCompactCurrency(totals.overdue)}
          hint={`${totals.overdueCount} ${totals.overdueCount === 1 ? "invoice" : "invoices"} past due`}
        />
      </div>

      <Card className="mt-6">
        <div className="border-b p-3">
          <Tabs
            value={filter}
            onValueChange={(v) => setFilter(v as StatusFilter)}
          >
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="draft">Draft</TabsTrigger>
              <TabsTrigger value="sent">Sent</TabsTrigger>
              <TabsTrigger value="overdue">Overdue</TabsTrigger>
              <TabsTrigger value="paid">Paid</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-xs text-muted-foreground border-b">
              <tr>
                <th className="text-left font-medium px-6 py-2.5">Invoice</th>
                <th className="text-left font-medium px-3 py-2.5">Agent</th>
                <th className="text-left font-medium px-3 py-2.5 hidden md:table-cell">
                  Issued
                </th>
                <th className="text-left font-medium px-3 py-2.5 hidden md:table-cell">
                  Due
                </th>
                <th className="text-left font-medium px-3 py-2.5">Status</th>
                <th className="text-right font-medium px-6 py-2.5">Amount</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((inv) => {
                const client = getClient(inv.clientId);
                const order = getOrder(inv.orderId);
                if (!client) return null;
                return (
                  <tr
                    key={inv.id}
                    className="border-b last:border-0 hover:bg-muted/40"
                  >
                    <td className="px-6 py-3 align-middle">
                      <Link
                        href={order ? `/orders/${order.id}` : "#"}
                        className="font-medium hover:underline underline-offset-4"
                      >
                        <span className="text-muted-foreground">
                          #{inv.number}
                        </span>{" "}
                        {order ? `Order #${order.number}` : "—"}
                      </Link>
                    </td>
                    <td className="px-3 py-3 align-middle">
                      <AgentCell client={client} />
                    </td>
                    <td className="px-3 py-3 align-middle text-muted-foreground hidden md:table-cell">
                      {format(new Date(inv.issuedAt), "MMM d, yyyy")}
                    </td>
                    <td className="px-3 py-3 align-middle text-muted-foreground hidden md:table-cell">
                      {format(new Date(inv.dueAt), "MMM d, yyyy")}
                    </td>
                    <td className="px-3 py-3 align-middle">
                      <InvoiceStatusBadge status={inv.status} />
                    </td>
                    <td className="px-6 py-3 align-middle text-right font-medium tabular-nums">
                      {formatCurrency(inv.amount)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
