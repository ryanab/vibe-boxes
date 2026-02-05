import { shuffle } from "./randomizer";

export function parseNames(input: string): string[] {
  // Split by newlines, commas, or tabs
  const names = input
    .split(/[\n,\t]+/)
    .map((name) => name.trim())
    .filter((name) => name.length > 0);

  // Remove duplicates while preserving order
  return [...new Set(names)];
}

export function distributeNames(names: string[]): string[][] {
  if (names.length === 0) {
    return Array(10)
      .fill(null)
      .map(() => Array(10).fill(""));
  }

  const total = 100;
  const perPerson = Math.floor(total / names.length);
  const remainder = total % names.length;

  // Build pool with even distribution
  const pool: string[] = [];
  names.forEach((name, i) => {
    const count = perPerson + (i < remainder ? 1 : 0);
    for (let j = 0; j < count; j++) {
      pool.push(name);
    }
  });

  // Shuffle pool
  const shuffled = shuffle(pool);

  // Convert to 10x10 grid
  const grid: string[][] = [];
  for (let i = 0; i < 10; i++) {
    grid.push(shuffled.slice(i * 10, (i + 1) * 10));
  }

  return grid;
}

export function getDistributionPreview(
  names: string[]
): { name: string; count: number }[] {
  if (names.length === 0) return [];

  const total = 100;
  const perPerson = Math.floor(total / names.length);
  const remainder = total % names.length;

  return names.map((name, i) => ({
    name,
    count: perPerson + (i < remainder ? 1 : 0),
  }));
}
