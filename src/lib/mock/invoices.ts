import { faker } from "@faker-js/faker";
import type { Invoice, InvoiceStatus } from "@/lib/types";
import { ORDERS } from "./orders";
import { NOW } from "./seed";

function invoiceStatusFor(orderStatus: string): InvoiceStatus {
  if (orderStatus === "paid") return "paid";
  if (orderStatus === "delivered")
    return faker.helpers.arrayElement<InvoiceStatus>(["sent", "sent", "overdue"]);
  if (orderStatus === "editing" || orderStatus === "shooting") return "sent";
  return "draft";
}

export function buildInvoices(): Invoice[] {
  return ORDERS.map((o, i) => {
    const issued = new Date(o.scheduledAt);
    issued.setHours(18, 0, 0, 0);
    const due = new Date(issued);
    due.setDate(due.getDate() + 14);
    const status = invoiceStatusFor(o.status);
    const paidAt =
      status === "paid"
        ? (() => {
            const p = new Date(issued);
            p.setDate(p.getDate() + faker.number.int({ min: 1, max: 12 }));
            return p.toISOString();
          })()
        : undefined;

    // overdue check
    const finalStatus =
      status === "sent" && due < NOW ? ("overdue" as InvoiceStatus) : status;

    return {
      id: `inv-${i + 1}`,
      number: 5000 + i,
      orderId: o.id,
      clientId: o.clientId,
      amount: o.total,
      status: finalStatus,
      issuedAt: issued.toISOString(),
      dueAt: due.toISOString(),
      paidAt,
    };
  });
}

export const INVOICES = buildInvoices();
