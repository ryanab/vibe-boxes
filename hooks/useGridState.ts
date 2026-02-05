"use client";

import { useCallback, useMemo } from "react";
import { BoxesData } from "@/types";
import { useLocalStorage } from "./useLocalStorage";
import { generateRandomNumbers } from "@/lib/randomizer";
import { distributeNames } from "@/lib/import";

export function useGridState() {
  const { data, setData, isLoaded } = useLocalStorage();

  // Check if all 100 boxes have names assigned
  const { isGridFull, filledCount } = useMemo(() => {
    let count = 0;
    for (const row of data.grid) {
      for (const cell of row) {
        if (cell && cell.trim() !== "") {
          count++;
        }
      }
    }
    return { isGridFull: count === 100, filledCount: count };
  }, [data.grid]);

  const updateCell = useCallback(
    (row: number, col: number, value: string) => {
      setData((prev) => {
        const newGrid = prev.grid.map((r) => [...r]);
        newGrid[row][col] = value;
        return { ...prev, grid: newGrid };
      });
    },
    [setData]
  );

  const updateSettings = useCallback(
    (settings: Partial<BoxesData["settings"]>) => {
      setData((prev) => ({
        ...prev,
        settings: { ...prev.settings, ...settings },
      }));
    },
    [setData]
  );

  const randomizeRows = useCallback(() => {
    if (data.numbers.locked || !isGridFull) return;
    setData((prev) => ({
      ...prev,
      numbers: { ...prev.numbers, rows: generateRandomNumbers() },
    }));
  }, [data.numbers.locked, isGridFull, setData]);

  const randomizeCols = useCallback(() => {
    if (data.numbers.locked || !isGridFull) return;
    setData((prev) => ({
      ...prev,
      numbers: { ...prev.numbers, cols: generateRandomNumbers() },
    }));
  }, [data.numbers.locked, isGridFull, setData]);

  const randomizeAll = useCallback(() => {
    if (data.numbers.locked || !isGridFull) return;
    setData((prev) => ({
      ...prev,
      numbers: {
        rows: generateRandomNumbers(),
        cols: generateRandomNumbers(),
        locked: true,
      },
    }));
  }, [data.numbers.locked, isGridFull, setData]);

  const toggleLock = useCallback(() => {
    setData((prev) => ({
      ...prev,
      numbers: { ...prev.numbers, locked: !prev.numbers.locked },
    }));
  }, [setData]);

  const importNames = useCallback(
    (names: string[]) => {
      const newGrid = distributeNames(names);
      setData((prev) => ({ ...prev, grid: newGrid }));
    },
    [setData]
  );

  const clearGrid = useCallback(() => {
    setData((prev) => ({
      ...prev,
      grid: Array(10)
        .fill(null)
        .map(() => Array(10).fill("")),
      numbers: { rows: null, cols: null, locked: false },
    }));
  }, [setData]);

  return {
    data,
    isLoaded,
    isGridFull,
    filledCount,
    updateCell,
    updateSettings,
    randomizeRows,
    randomizeCols,
    randomizeAll,
    toggleLock,
    importNames,
    clearGrid,
  };
}
