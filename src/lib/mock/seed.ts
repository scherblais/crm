import { faker } from "@faker-js/faker";

faker.seed(42);

export const NOW = new Date("2026-05-21T10:00:00.000Z");

export const SEED_FAKER = faker;

export function daysFromNow(days: number, hour = 10): Date {
  const d = new Date(NOW);
  d.setDate(d.getDate() + days);
  d.setHours(hour, 0, 0, 0);
  return d;
}

export function pickN<T>(arr: readonly T[], n: number): T[] {
  const copy = [...arr];
  const out: T[] = [];
  for (let i = 0; i < n && copy.length; i++) {
    const idx = faker.number.int({ min: 0, max: copy.length - 1 });
    out.push(copy.splice(idx, 1)[0]);
  }
  return out;
}
