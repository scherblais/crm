"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { format } from "date-fns";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { AgentCell } from "@/components/agent-cell";
import { useCrm } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import { MailIcon, PhoneIcon, SearchIcon } from "@/components/icons";

export default function ClientsPage() {
  const clients = useCrm((s) => s.clients);
  const orders = useCrm((s) => s.orders);
  const invoices = useCrm((s) => s.invoices);
  const [search, setSearch] = useState("");

  const enriched = useMemo(() => {
    return clients
      .map((c) => {
        const cOrders = orders.filter((o) => o.clientId === c.id);
        const cInvoices = invoices.filter(
          (i) => i.clientId === c.id && i.status === "paid",
        );
        const ltv = cInvoices.reduce((s, i) => s + i.amount, 0);
        const lastOrder = cOrders[0]?.scheduledAt;
        return { client: c, orderCount: cOrders.length, ltv, lastOrder };
      })
      .filter((r) => {
        if (!search) return true;
        const q = search.toLowerCase();
        return (
          r.client.name.toLowerCase().includes(q) ||
          r.client.brokerage.toLowerCase().includes(q) ||
          r.client.email.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => b.ltv - a.ltv);
  }, [clients, orders, invoices, search]);

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Clients"
        description="Real estate agents who book with your studio."
      />

      <Card>
        <div className="flex items-center justify-between gap-3 border-b p-3">
          <div className="relative w-full sm:w-72">
            <SearchIcon className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter clients…"
              className="pl-8"
            />
          </div>
          <p className="text-xs text-muted-foreground">
            {enriched.length} of {clients.length}
          </p>
        </div>
        <CardContent className="p-0 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-xs text-muted-foreground border-b">
              <tr>
                <th className="text-left font-medium px-6 py-2.5">Agent</th>
                <th className="text-left font-medium px-3 py-2.5 hidden md:table-cell">
                  Contact
                </th>
                <th className="text-right font-medium px-3 py-2.5">Orders</th>
                <th className="text-right font-medium px-3 py-2.5 hidden sm:table-cell">
                  Last order
                </th>
                <th className="text-right font-medium px-6 py-2.5">LTV</th>
              </tr>
            </thead>
            <tbody>
              {enriched.map(({ client, orderCount, ltv, lastOrder }) => (
                <tr
                  key={client.id}
                  className="border-b last:border-0 hover:bg-muted/40"
                >
                  <td className="px-6 py-3 align-middle">
                    <Link href={`/clients/${client.id}`}>
                      <AgentCell client={client} />
                    </Link>
                  </td>
                  <td className="px-3 py-3 align-middle text-muted-foreground hidden md:table-cell">
                    <div className="space-y-0.5 text-xs">
                      <p className="flex items-center gap-1.5">
                        <MailIcon className="size-3" />
                        {client.email}
                      </p>
                      <p className="flex items-center gap-1.5">
                        <PhoneIcon className="size-3" />
                        {client.phone}
                      </p>
                    </div>
                  </td>
                  <td className="px-3 py-3 align-middle text-right tabular-nums">
                    {orderCount}
                  </td>
                  <td className="px-3 py-3 align-middle text-right text-muted-foreground hidden sm:table-cell">
                    {lastOrder
                      ? format(new Date(lastOrder), "MMM d, yyyy")
                      : "—"}
                  </td>
                  <td className="px-6 py-3 align-middle text-right font-medium tabular-nums">
                    {formatCurrency(ltv)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
