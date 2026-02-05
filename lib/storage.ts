import { BoxesData, DEFAULT_DATA } from "@/types";

const STORAGE_KEY = "superBowlBoxes";

export function loadData(): BoxesData {
  if (typeof window === "undefined") {
    return DEFAULT_DATA;
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as BoxesData;
      // Ensure grid is properly initialized
      if (!parsed.grid || parsed.grid.length !== 10) {
        parsed.grid = DEFAULT_DATA.grid;
      }
      return parsed;
    }
  } catch (e) {
    console.error("Failed to load data from localStorage:", e);
  }

  return DEFAULT_DATA;
}

export function saveData(data: BoxesData): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error("Failed to save data to localStorage:", e);
  }
}

export function clearData(): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error("Failed to clear data from localStorage:", e);
  }
}
