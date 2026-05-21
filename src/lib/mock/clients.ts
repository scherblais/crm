import { faker } from "@faker-js/faker";
import type { Client } from "@/lib/types";
import { NOW } from "./seed";

const BROKERAGES = [
  "Compass",
  "Sotheby's International",
  "Coldwell Banker",
  "Keller Williams",
  "RE/MAX",
  "Berkshire Hathaway HomeServices",
  "Douglas Elliman",
  "Corcoran",
  "Halstead",
  "eXp Realty",
  "@properties",
  "Engel & Völkers",
];

export function buildClients(): Client[] {
  const out: Client[] = [];
  for (let i = 0; i < 25; i++) {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const name = `${firstName} ${lastName}`;
    const joinedDaysAgo = faker.number.int({ min: 30, max: 800 });
    const joinedAt = new Date(NOW);
    joinedAt.setDate(joinedAt.getDate() - joinedDaysAgo);
    out.push({
      id: `cli-${i + 1}`,
      name,
      email: faker.internet.email({ firstName, lastName }).toLowerCase(),
      phone: faker.phone.number({ style: "national" }),
      brokerage: faker.helpers.arrayElement(BROKERAGES),
      avatarSeed: `${firstName}${lastName}${i}`,
      joinedAt: joinedAt.toISOString(),
    });
  }
  return out;
}

export const CLIENTS = buildClients();
