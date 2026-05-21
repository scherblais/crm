import { faker } from "@faker-js/faker";
import type { Photographer, ServiceCategory } from "@/lib/types";

const SPECIALTIES_POOL: ServiceCategory[][] = [
  ["photo", "twilight"],
  ["photo", "aerial", "video"],
  ["photo", "tour", "floorplan"],
  ["video", "aerial"],
  ["photo", "twilight", "tour"],
  ["photo", "video", "floorplan"],
];

const NAMES = [
  "Alex Rivera",
  "Sam Chen",
  "Jordan Patel",
  "Maya Okafor",
  "Devon Brooks",
  "Riley Park",
];

export function buildPhotographers(): Photographer[] {
  return NAMES.map((name, i) => {
    const [firstName, lastName] = name.split(" ");
    return {
      id: `pg-${i + 1}`,
      name,
      email: faker.internet.email({ firstName, lastName }).toLowerCase(),
      phone: faker.phone.number({ style: "national" }),
      avatarSeed: `${firstName}${lastName}`,
      specialties: SPECIALTIES_POOL[i % SPECIALTIES_POOL.length],
      active: true,
    };
  });
}

export const PHOTOGRAPHERS = buildPhotographers();
