import { faker } from "@faker-js/faker";
import type { Property, PropertyStatus } from "@/lib/types";
import { CLIENTS } from "./clients";
import { NOW } from "./seed";

const STATUSES: PropertyStatus[] = [
  "active",
  "active",
  "active",
  "pending",
  "sold",
  "draft",
];

const CITIES: Array<{ city: string; state: string; zip: string }> = [
  { city: "Austin", state: "TX", zip: "78704" },
  { city: "Brooklyn", state: "NY", zip: "11211" },
  { city: "Seattle", state: "WA", zip: "98103" },
  { city: "Denver", state: "CO", zip: "80206" },
  { city: "Nashville", state: "TN", zip: "37206" },
  { city: "Portland", state: "OR", zip: "97214" },
  { city: "Charleston", state: "SC", zip: "29401" },
  { city: "Boulder", state: "CO", zip: "80302" },
  { city: "Asheville", state: "NC", zip: "28801" },
  { city: "Santa Fe", state: "NM", zip: "87501" },
];

export function buildProperties(): Property[] {
  const out: Property[] = [];
  for (let i = 0; i < 40; i++) {
    const loc = faker.helpers.arrayElement(CITIES);
    const client = faker.helpers.arrayElement(CLIENTS);
    const createdDaysAgo = faker.number.int({ min: 1, max: 120 });
    const createdAt = new Date(NOW);
    createdAt.setDate(createdAt.getDate() - createdDaysAgo);

    const photoCount = faker.number.int({ min: 8, max: 20 });
    const photoSeeds = Array.from({ length: photoCount }, (_, k) =>
      faker.number.int({ min: 0, max: 999 }) + k,
    );

    out.push({
      id: `prop-${i + 1}`,
      address: `${faker.location.buildingNumber()} ${faker.location.street()}`,
      city: loc.city,
      state: loc.state,
      zip: loc.zip,
      beds: faker.number.int({ min: 2, max: 6 }),
      baths: faker.number.int({ min: 1, max: 5 }),
      sqft: faker.number.int({ min: 1100, max: 5800 }),
      listPrice: faker.number.int({ min: 425000, max: 3200000 }),
      clientId: client.id,
      status: faker.helpers.arrayElement(STATUSES),
      coverPhotoSeed: faker.number.int({ min: 0, max: 999 }),
      photoSeeds,
      hasVideo: faker.datatype.boolean({ probability: 0.55 }),
      hasTour: faker.datatype.boolean({ probability: 0.4 }),
      hasFloorPlan: faker.datatype.boolean({ probability: 0.65 }),
      createdAt: createdAt.toISOString(),
    });
  }
  return out;
}

export const PROPERTIES = buildProperties();
