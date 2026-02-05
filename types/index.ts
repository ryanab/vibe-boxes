export interface BoxesData {
  version: number;
  settings: {
    homeTeam: string;
    awayTeam: string;
    title: string;
  };
  grid: string[][];
  numbers: {
    rows: number[] | null;
    cols: number[] | null;
    locked: boolean;
  };
}

export const DEFAULT_DATA: BoxesData = {
  version: 1,
  settings: {
    homeTeam: "Patriots",
    awayTeam: "Seahawks",
    title: "Super Bowl Boxes",
  },
  grid: Array(10)
    .fill(null)
    .map(() => Array(10).fill("")),
  numbers: {
    rows: null,
    cols: null,
    locked: false,
  },
};
