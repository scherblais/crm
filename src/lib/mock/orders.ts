import { faker } from "@faker-js/faker";
import type { Order, OrderStatus } from "@/lib/types";
import { PROPERTIES } from "./properties";
import { PHOTOGRAPHERS } from "./photographers";
import { SERVICES } from "./services";
import { NOW, pickN } from "./seed";

function statusForDateOffset(daysFromNow: number): OrderStatus {
  if (daysFromNow > 7) return "scheduled";
  if (daysFromNow > 1)
    return faker.helpers.arrayElement<OrderStatus>(["scheduled", "pending"]);
  if (daysFromNow > -1)
    return faker.helpers.arrayElement<OrderStatus>(["shooting", "scheduled"]);
  if (daysFromNow > -3)
    return faker.helpers.arrayElement<OrderStatus>(["editing", "shooting"]);
  if (daysFromNow > -10)
    return faker.helpers.arrayElement<OrderStatus>(["editing", "delivered"]);
  if (daysFromNow > -30)
    return faker.helpers.arrayElement<OrderStatus>(["delivered", "paid"]);
  return "paid";
}

export function buildOrders(): Order[] {
  const out: Order[] = [];
  for (let i = 0; i < 60; i++) {
    const daysOffset = faker.number.int({ min: -90, max: 30 });
    const scheduled = new Date(NOW);
    scheduled.setDate(scheduled.getDate() + daysOffset);
    scheduled.setHours(faker.helpers.arrayElement([9, 10, 11, 13, 14, 15, 16]));
    scheduled.setMinutes(faker.helpers.arrayElement([0, 30]));

    const status = statusForDateOffset(daysOffset);
    const numServices = faker.number.int({ min: 1, max: 4 });
    const services = pickN(SERVICES, numServices);
    const property = faker.helpers.arrayElement(PROPERTIES);
    const photographer = faker.helpers.arrayElement(PHOTOGRAPHERS);
    const total = services.reduce((s, x) => s + x.price, 0);
    const duration = services.reduce((s, x) => s + x.duration, 0);

    const createdAt = new Date(scheduled);
    createdAt.setDate(createdAt.getDate() - faker.number.int({ min: 1, max: 14 }));

    const deliveredAt =
      status === "delivered" || status === "paid"
        ? (() => {
            const d = new Date(scheduled);
            d.setDate(d.getDate() + faker.number.int({ min: 1, max: 4 }));
            return d.toISOString();
          })()
        : undefined;

    out.push({
      id: `ord-${i + 1}`,
      number: 1000 + i,
      propertyId: property.id,
      clientId: property.clientId,
      photographerId: photographer.id,
      serviceIds: services.map((s) => s.id),
      status,
      scheduledAt: scheduled.toISOString(),
      durationMin: duration,
      total,
      createdAt: createdAt.toISOString(),
      deliveredAt,
    });
  }
  return out.sort(
    (a, b) =>
      new Date(b.scheduledAt).getTime() - new Date(a.scheduledAt).getTime(),
  );
}

export const ORDERS = buildOrders();
