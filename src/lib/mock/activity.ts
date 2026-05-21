import { faker } from "@faker-js/faker";
import type { ActivityItem } from "@/lib/types";
import { ORDERS } from "./orders";
import { CLIENTS } from "./clients";
import { PHOTOGRAPHERS } from "./photographers";
import { NOW } from "./seed";

export function buildActivity(): ActivityItem[] {
  const recent = ORDERS.filter((o) => {
    const t = new Date(o.scheduledAt).getTime();
    return Math.abs(t - NOW.getTime()) < 14 * 24 * 3600 * 1000;
  }).slice(0, 12);

  const items: ActivityItem[] = [];
  recent.forEach((o, i) => {
    const client = CLIENTS.find((c) => c.id === o.clientId)!;
    const pg = PHOTOGRAPHERS.find((p) => p.id === o.photographerId)!;
    const at = new Date(NOW);
    at.setHours(at.getHours() - i * faker.number.int({ min: 2, max: 9 }));

    let kind: ActivityItem["kind"];
    let actor: string;
    if (o.status === "paid") {
      kind = "paid";
      actor = client.name;
    } else if (o.status === "delivered") {
      kind = "delivered";
      actor = pg.name;
    } else if (o.status === "shooting" || o.status === "editing") {
      kind = "shot_complete";
      actor = pg.name;
    } else if (o.status === "scheduled") {
      kind = "scheduled";
      actor = client.name;
    } else {
      kind = "order_created";
      actor = client.name;
    }

    items.push({
      id: `act-${i + 1}`,
      kind,
      orderId: o.id,
      actorName: actor,
      at: at.toISOString(),
    });
  });

  return items.sort(
    (a, b) => new Date(b.at).getTime() - new Date(a.at).getTime(),
  );
}

export const ACTIVITY = buildActivity();
