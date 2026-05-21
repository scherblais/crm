"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { format } from "date-fns";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { OrderStatusBadge } from "@/components/status-badge";
import { MockAvatar } from "@/components/mock-photo";
import { useCrm } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import {
  MailIcon,
  PhoneIcon,
  PlusIcon,
  ChevronLeftIcon,
} from "@/components/icons";

export default function ClientDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const client = useCrm((s) => s.getClient(params.id));
  const orders = useCrm((s) => s.ordersForClient(params.id));
  const invoices = useCrm((s) => s.invoices);
  const getProperty = useCrm((s) => s.getProperty);

  if (!client) {
    return (
      <div className="mx-auto max-w-3xl text-center py-24">
        <h1 className="text-2xl font-semibold">Client not found</h1>
        <Button className="mt-4" onClick={() => router.push("/clients")}>
          Back to clients
        </Button>
      </div>
    );
  }

  const ltv = invoices
    .filter((i) => i.clientId === client.id && i.status === "paid")
    .reduce((s, i) => s + i.amount, 0);

  const avgTicket = orders.length
    ? orders.reduce((s, o) => s + o.total, 0) / orders.length
    : 0;

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title={client.name}
        description={client.brokerage}
        actions={
          <>
            <Button variant="ghost" asChild>
              <Link href="/clients">
                <ChevronLeftIcon />
                All clients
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

      <Card>
        <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <MockAvatar
              seed={client.avatarSeed}
              name={client.name}
              size={56}
              className="rounded-full"
            />
            <div className="space-y-1">
              <h2 className="text-lg font-semibold">{client.name}</h2>
              <p className="text-sm text-muted-foreground">{client.brokerage}</p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground pt-1">
                <span className="flex items-center gap-1.5">
                  <MailIcon className="size-3.5" />
                  {client.email}
                </span>
                <span className="flex items-center gap-1.5">
                  <PhoneIcon className="size-3.5" />
                  {client.phone}
                </span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 shrink-0">
            <Stat label="Orders" value={String(orders.length)} />
            <Stat label="Avg ticket" value={formatCurrency(avgTicket)} />
            <Stat label="LTV" value={formatCurrency(ltv)} />
          </div>
        </CardContent>
      </Card>

      <Card className="mt-4">
        <CardHeader className="border-b">
          <CardTitle>Order history</CardTitle>
        </CardHeader>
        <CardContent className="p-0 overflow-x-auto">
          {orders.length === 0 ? (
            <p className="px-6 py-12 text-center text-sm text-muted-foreground">
              No orders yet.
            </p>
          ) : (
            <table className="w-full text-sm">
              <thead className="text-xs text-muted-foreground border-b">
                <tr>
                  <th className="text-left font-medium px-6 py-2.5">Order</th>
                  <th className="text-left font-medium px-3 py-2.5">
                    Scheduled
                  </th>
                  <th className="text-left font-medium px-3 py-2.5">Status</th>
                  <th className="text-right font-medium px-6 py-2.5">Price</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => {
                  const property = getProperty(o.propertyId);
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
                      </td>
                      <td className="px-3 py-3 align-middle text-muted-foreground">
                        {format(new Date(o.scheduledAt), "MMM d, yyyy")}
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
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center sm:text-right">
      <p className="text-xs text-muted-foreground uppercase tracking-wide">
        {label}
      </p>
      <p className="text-lg font-semibold tabular-nums mt-0.5">{value}</p>
    </div>
  );
}
