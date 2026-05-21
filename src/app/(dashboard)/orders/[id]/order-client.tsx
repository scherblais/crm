"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { format } from "date-fns";
import { toast } from "sonner";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { OrderStatusBadge, InvoiceStatusBadge } from "@/components/status-badge";
import { OrderStatusPipeline } from "@/components/order-status-pipeline";
import { AgentCell } from "@/components/agent-cell";
import { MockPhoto, MockAvatar } from "@/components/mock-photo";
import { useCrm } from "@/lib/store";
import { ORDER_STATUSES, ORDER_STATUS_LABEL } from "@/lib/types";
import type { OrderStatus } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  CopyIcon,
  DownloadIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  SendIcon,
} from "@/components/icons";

export default function OrderDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const order = useCrm((s) => s.getOrder(params.id));
  const services = useCrm((s) => s.services);
  const invoices = useCrm((s) => s.invoices);
  const updateOrderStatus = useCrm((s) => s.updateOrderStatus);
  const getClient = useCrm((s) => s.getClient);
  const getProperty = useCrm((s) => s.getProperty);
  const getPhotographer = useCrm((s) => s.getPhotographer);

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl text-center py-24">
        <h1 className="text-2xl font-semibold">Order not found</h1>
        <p className="text-muted-foreground mt-2">
          We couldn&apos;t find that order. Try again from the list.
        </p>
        <Button className="mt-4" onClick={() => router.push("/orders")}>
          Back to orders
        </Button>
      </div>
    );
  }

  const property = getProperty(order.propertyId);
  const client = getClient(order.clientId);
  const photographer = getPhotographer(order.photographerId);
  const invoice = invoices.find((i) => i.orderId === order.id);
  const orderServices = order.serviceIds
    .map((id) => services.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => s !== undefined);

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        title={`Order #${order.number}`}
        description={`${property?.address}, ${property?.city}, ${property?.state}`}
        actions={
          <>
            <Button variant="outline" asChild>
              <Link href="/orders">Back</Link>
            </Button>
            {property && (
              <Button asChild>
                <Link href={`/properties/${property.id}`} target="_blank">
                  Open delivery
                  <ArrowRightIcon />
                </Link>
              </Button>
            )}
          </>
        }
      />

      <Card className="p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <OrderStatusBadge status={order.status} />
              <span className="text-xs text-muted-foreground">
                Created {format(new Date(order.createdAt), "MMM d, yyyy")}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Scheduled{" "}
              <span className="text-foreground font-medium">
                {format(new Date(order.scheduledAt), "EEEE, MMM d · h:mm a")}
              </span>{" "}
              · {order.durationMin} min
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Move to</span>
            <Select
              value={order.status}
              onValueChange={(v) => {
                updateOrderStatus(order.id, v as OrderStatus);
                toast.success(`Moved to ${ORDER_STATUS_LABEL[v as OrderStatus]}`);
              }}
            >
              <SelectTrigger size="sm" className="w-36">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ORDER_STATUSES.map((s) => (
                  <SelectItem key={s} value={s}>
                    {ORDER_STATUS_LABEL[s]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="mt-6">
          <OrderStatusPipeline status={order.status} />
        </div>
      </Card>

      <div className="grid gap-4 mt-4 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <Tabs defaultValue="details">
            <TabsList>
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="services">
                Services ({orderServices.length})
              </TabsTrigger>
              <TabsTrigger value="media">Media</TabsTrigger>
              <TabsTrigger value="invoice">Invoice</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
            </TabsList>

            <TabsContent value="details" className="space-y-4">
              <Card>
                <CardHeader className="border-b">
                  <CardTitle>Shoot details</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-x-6 gap-y-4 p-6 sm:grid-cols-2">
                  <DetailRow
                    icon={<MapPinIcon className="size-4" />}
                    label="Address"
                    value={`${property?.address}, ${property?.city}, ${property?.state} ${property?.zip}`}
                  />
                  <DetailRow
                    icon={<CalendarIcon className="size-4" />}
                    label="Scheduled"
                    value={format(
                      new Date(order.scheduledAt),
                      "EEE MMM d, yyyy · h:mm a",
                    )}
                  />
                  <DetailRow
                    icon={<ClockIcon className="size-4" />}
                    label="Duration"
                    value={`${order.durationMin} minutes`}
                  />
                  <DetailRow
                    label="Property"
                    value={
                      property
                        ? `${property.beds} bed · ${property.baths} bath · ${property.sqft.toLocaleString()} sqft`
                        : "—"
                    }
                  />
                  <DetailRow
                    label="List price"
                    value={property ? formatCurrency(property.listPrice) : "—"}
                  />
                  <DetailRow
                    label="Order total"
                    value={formatCurrency(order.total)}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="services">
              <Card>
                <ul className="divide-y">
                  {orderServices.map((s) => (
                    <li
                      key={s.id}
                      className="flex items-center justify-between gap-4 px-6 py-4"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium">{s.name}</p>
                        <p className="text-xs text-muted-foreground line-clamp-1">
                          {s.description}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-medium tabular-nums">
                          {formatCurrency(s.price)}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {s.duration} min
                        </p>
                      </div>
                    </li>
                  ))}
                  <li className="flex items-center justify-between gap-4 px-6 py-4 bg-muted/30">
                    <span className="text-sm font-medium">Total</span>
                    <span className="text-base font-semibold tabular-nums">
                      {formatCurrency(order.total)}
                    </span>
                  </li>
                </ul>
              </Card>
            </TabsContent>

            <TabsContent value="media">
              <Card>
                <CardHeader className="border-b flex-row items-center justify-between">
                  <div>
                    <CardTitle>Delivered media</CardTitle>
                    <p className="text-xs text-muted-foreground mt-1">
                      {property?.photoSeeds.length ?? 0} photos
                      {property?.hasVideo ? " · video tour" : ""}
                      {property?.hasFloorPlan ? " · floor plan" : ""}
                    </p>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => toast.success("Download started (mock)")}>
                    <DownloadIcon />
                    Download all
                  </Button>
                </CardHeader>
                <CardContent className="p-4">
                  {property && property.photoSeeds.length ? (
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
                      {property.photoSeeds.slice(0, 8).map((seed, i) => (
                        <div
                          key={seed}
                          className="aspect-[4/3] overflow-hidden rounded-md border bg-muted"
                        >
                          <MockPhoto seed={seed + i} />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground py-6 text-center">
                      No media uploaded yet.
                    </p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="invoice">
              {invoice ? (
                <Card>
                  <CardHeader className="border-b flex-row items-center justify-between">
                    <div>
                      <CardTitle>Invoice #{invoice.number}</CardTitle>
                      <p className="text-xs text-muted-foreground mt-1">
                        Issued {format(new Date(invoice.issuedAt), "MMM d, yyyy")}{" "}
                        · Due {format(new Date(invoice.dueAt), "MMM d, yyyy")}
                      </p>
                    </div>
                    <InvoiceStatusBadge status={invoice.status} />
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-muted-foreground">Amount due</p>
                      <p className="text-2xl font-semibold tabular-nums">
                        {formatCurrency(invoice.amount)}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => toast.success("Invoice sent to client")}
                      >
                        <SendIcon />
                        Send to client
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => toast.success("Copied invoice link")}
                      >
                        <CopyIcon />
                        Copy link
                      </Button>
                      {invoice.status !== "paid" && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => toast.success("Marked as paid")}
                        >
                          <CheckIcon />
                          Mark paid
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="p-12 text-center text-sm text-muted-foreground">
                  No invoice yet for this order.
                </Card>
              )}
            </TabsContent>

            <TabsContent value="activity">
              <Card>
                <ul className="divide-y">
                  <ActivityLine
                    label="Order created"
                    at={order.createdAt}
                  />
                  <ActivityLine
                    label="Scheduled with photographer"
                    at={order.scheduledAt}
                  />
                  {order.deliveredAt && (
                    <ActivityLine
                      label="Media delivered to client"
                      at={order.deliveredAt}
                    />
                  )}
                </ul>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-4">
          {client && (
            <Card>
              <CardHeader className="border-b">
                <CardTitle className="text-base">Client</CardTitle>
              </CardHeader>
              <CardContent className="p-5 space-y-3">
                <AgentCell client={client} size={40} />
                <div className="space-y-1.5 text-sm">
                  <p className="flex items-center gap-2 text-muted-foreground">
                    <MailIcon className="size-3.5" />
                    <a className="hover:text-foreground" href={`mailto:${client.email}`}>
                      {client.email}
                    </a>
                  </p>
                  <p className="flex items-center gap-2 text-muted-foreground">
                    <PhoneIcon className="size-3.5" />
                    {client.phone}
                  </p>
                </div>
                <Button asChild variant="outline" size="sm" className="w-full">
                  <Link href={`/clients/${client.id}`}>View profile</Link>
                </Button>
              </CardContent>
            </Card>
          )}
          {photographer && (
            <Card>
              <CardHeader className="border-b">
                <CardTitle className="text-base">Photographer</CardTitle>
              </CardHeader>
              <CardContent className="p-5 space-y-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <MockAvatar
                    seed={photographer.avatarSeed}
                    name={photographer.name}
                    size={40}
                    className="rounded-full shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{photographer.name}</p>
                    <p className="text-xs text-muted-foreground truncate capitalize">
                      {photographer.specialties.join(" · ")}
                    </p>
                  </div>
                </div>
                <div className="space-y-1.5 text-sm">
                  <p className="flex items-center gap-2 text-muted-foreground">
                    <MailIcon className="size-3.5" />
                    {photographer.email}
                  </p>
                  <p className="flex items-center gap-2 text-muted-foreground">
                    <PhoneIcon className="size-3.5" />
                    {photographer.phone}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
          {property && (
            <Card>
              <CardHeader className="border-b">
                <CardTitle className="text-base">Property</CardTitle>
              </CardHeader>
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <MockPhoto seed={property.coverPhotoSeed} />
              </div>
              <CardContent className="p-5 space-y-1">
                <p className="text-sm font-medium">{property.address}</p>
                <p className="text-sm text-muted-foreground">
                  {property.city}, {property.state} {property.zip}
                </p>
                <p className="text-xs text-muted-foreground pt-2">
                  {property.beds} bd · {property.baths} ba ·{" "}
                  {property.sqft.toLocaleString()} sqft
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon?: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div>
      <p className="flex items-center gap-1.5 text-xs uppercase tracking-wide text-muted-foreground">
        {icon}
        {label}
      </p>
      <p className="mt-1 text-sm">{value}</p>
    </div>
  );
}

function ActivityLine({ label, at }: { label: string; at: string }) {
  return (
    <li className="flex items-center gap-3 px-6 py-3.5 text-sm">
      <span className="size-1.5 rounded-full bg-foreground/60" />
      <span className="flex-1">{label}</span>
      <span className="text-xs text-muted-foreground">
        {format(new Date(at), "MMM d, yyyy · h:mm a")}
      </span>
    </li>
  );
}
