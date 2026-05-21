import { cn } from "@/lib/utils";
import type { InvoiceStatus, OrderStatus, PropertyStatus } from "@/lib/types";
import {
  ORDER_STATUS_LABEL,
  INVOICE_STATUS_LABEL,
} from "@/lib/types";

const ORDER_STYLES: Record<OrderStatus, string> = {
  pending:
    "bg-amber-100 text-amber-900 dark:bg-amber-500/15 dark:text-amber-300 ring-amber-200/60 dark:ring-amber-500/30",
  scheduled:
    "bg-blue-100 text-blue-900 dark:bg-blue-500/15 dark:text-blue-300 ring-blue-200/60 dark:ring-blue-500/30",
  shooting:
    "bg-violet-100 text-violet-900 dark:bg-violet-500/15 dark:text-violet-300 ring-violet-200/60 dark:ring-violet-500/30",
  editing:
    "bg-fuchsia-100 text-fuchsia-900 dark:bg-fuchsia-500/15 dark:text-fuchsia-300 ring-fuchsia-200/60 dark:ring-fuchsia-500/30",
  delivered:
    "bg-emerald-100 text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-300 ring-emerald-200/60 dark:ring-emerald-500/30",
  paid:
    "bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-900 ring-zinc-900/10 dark:ring-zinc-100/10",
};

const INVOICE_STYLES: Record<InvoiceStatus, string> = {
  draft:
    "bg-zinc-100 text-zinc-700 dark:bg-zinc-500/15 dark:text-zinc-300 ring-zinc-200/60 dark:ring-zinc-500/30",
  sent:
    "bg-blue-100 text-blue-900 dark:bg-blue-500/15 dark:text-blue-300 ring-blue-200/60 dark:ring-blue-500/30",
  paid:
    "bg-emerald-100 text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-300 ring-emerald-200/60 dark:ring-emerald-500/30",
  overdue:
    "bg-rose-100 text-rose-900 dark:bg-rose-500/15 dark:text-rose-300 ring-rose-200/60 dark:ring-rose-500/30",
};

const PROPERTY_STYLES: Record<PropertyStatus, string> = {
  active:
    "bg-emerald-100 text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-300 ring-emerald-200/60 dark:ring-emerald-500/30",
  pending:
    "bg-amber-100 text-amber-900 dark:bg-amber-500/15 dark:text-amber-300 ring-amber-200/60 dark:ring-amber-500/30",
  sold:
    "bg-blue-100 text-blue-900 dark:bg-blue-500/15 dark:text-blue-300 ring-blue-200/60 dark:ring-blue-500/30",
  "off-market":
    "bg-zinc-100 text-zinc-700 dark:bg-zinc-500/15 dark:text-zinc-300 ring-zinc-200/60 dark:ring-zinc-500/30",
  draft:
    "bg-zinc-100 text-zinc-700 dark:bg-zinc-500/15 dark:text-zinc-300 ring-zinc-200/60 dark:ring-zinc-500/30",
};

const PROPERTY_LABEL: Record<PropertyStatus, string> = {
  active: "Active",
  pending: "Pending",
  sold: "Sold",
  "off-market": "Off-market",
  draft: "Draft",
};

const base =
  "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset whitespace-nowrap";

export function OrderStatusBadge({
  status,
  className,
}: {
  status: OrderStatus;
  className?: string;
}) {
  return (
    <span className={cn(base, ORDER_STYLES[status], className)}>
      {ORDER_STATUS_LABEL[status]}
    </span>
  );
}

export function InvoiceStatusBadge({
  status,
  className,
}: {
  status: InvoiceStatus;
  className?: string;
}) {
  return (
    <span className={cn(base, INVOICE_STYLES[status], className)}>
      {INVOICE_STATUS_LABEL[status]}
    </span>
  );
}

export function PropertyStatusBadge({
  status,
  className,
}: {
  status: PropertyStatus;
  className?: string;
}) {
  return (
    <span className={cn(base, PROPERTY_STYLES[status], className)}>
      {PROPERTY_LABEL[status]}
    </span>
  );
}
