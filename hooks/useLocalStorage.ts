"use client";

import { useState, useEffect, useCallback } from "react";
import { BoxesData, DEFAULT_DATA } from "@/types";
import { loadData, saveData } from "@/lib/storage";

export function useLocalStorage() {
  const [data, setDataState] = useState<BoxesData>(DEFAULT_DATA);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = loadData();
    setDataState(stored);
    setIsLoaded(true);
  }, []);

  // Save to localStorage on change
  const setData = useCallback((newData: BoxesData | ((prev: BoxesData) => BoxesData)) => {
    setDataState((prev) => {
      const updated = typeof newData === "function" ? newData(prev) : newData;
      saveData(updated);
      return updated;
    });
  }, []);

  return { data, setData, isLoaded };
}
