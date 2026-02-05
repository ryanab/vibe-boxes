"use client";

import { forwardRef } from "react";
import { Cell } from "./Cell";
import { BoxesData } from "@/types";

interface GridProps {
  data: BoxesData;
  onCellClick: (row: number, col: number) => void;
}

// Using inline styles with hex colors for html2canvas compatibility
const colors = {
  white: "#ffffff",
  blue100: "#dbeafe",
  blue600: "#2563eb",
  green100: "#dcfce7",
  green600: "#16a34a",
  gray200: "#e5e7eb",
  gray900: "#111827",
};

export const Grid = forwardRef<HTMLDivElement, GridProps>(
  ({ data, onCellClick }, ref) => {
    const { grid, settings, numbers } = data;
    const rowNumbers = numbers.rows || Array(10).fill(null);
    const colNumbers = numbers.cols || Array(10).fill(null);

    return (
      <div
        ref={ref}
        className="p-6 inline-block rounded-lg"
        style={{ backgroundColor: colors.white }}
      >
        {/* Title */}
        <h2
          className="text-xl sm:text-2xl font-bold text-center mb-4"
          style={{ color: colors.gray900, fontFamily: "'Outfit', sans-serif" }}
        >
          {settings.title}
        </h2>

        <div className="flex">
          {/* Left side: Away team label */}
          <div className="flex flex-col justify-center mr-2" style={{ width: "24px" }}>
            <div
              className="font-bold text-sm sm:text-base whitespace-nowrap"
              style={{
                color: colors.blue600,
                fontFamily: "'Outfit', sans-serif",
                transform: "rotate(-90deg)",
                transformOrigin: "center center",
              }}
            >
              {settings.awayTeam}
            </div>
          </div>

          {/* Main grid area */}
          <div>
            {/* Home Team Label */}
            <div
              className="h-8 flex items-center justify-center font-bold text-sm sm:text-base ml-8"
              style={{ color: colors.green600, fontFamily: "'Outfit', sans-serif" }}
            >
              {settings.homeTeam}
            </div>

            {/* Column numbers + row numbers + grid */}
            <div className="flex">
              {/* Row numbers column with top spacer */}
              <div className="flex flex-col">
                {/* Spacer to align with column numbers */}
                <div className="h-8 w-8" />
                {/* Row numbers (Away team - left side) */}
                {rowNumbers.map((num, i) => (
                  <div
                    key={i}
                    className="w-8 h-16 sm:h-20 flex items-center justify-center font-bold text-base"
                    style={{
                      background: `linear-gradient(135deg, ${colors.blue100} 0%, #bfdbfe 100%)`,
                      border: `1px solid ${colors.gray200}`,
                      color: colors.gray900,
                      fontFamily: "'Outfit', sans-serif",
                    }}
                  >
                    {num !== null ? num : "?"}
                  </div>
                ))}
              </div>

              {/* Column numbers + grid cells */}
              <div>
                {/* Column numbers (Home team - top) */}
                <div className="grid grid-cols-10">
                  {colNumbers.map((num, i) => (
                    <div
                      key={i}
                      className="w-16 sm:w-20 h-8 flex items-center justify-center font-bold text-base"
                      style={{
                        background: `linear-gradient(135deg, ${colors.green100} 0%, #bbf7d0 100%)`,
                        border: `1px solid ${colors.gray200}`,
                        color: colors.gray900,
                        fontFamily: "'Outfit', sans-serif",
                      }}
                    >
                      {num !== null ? num : "?"}
                    </div>
                  ))}
                </div>

                {/* Grid cells */}
                <div className="grid grid-cols-10">
                  {grid.map((row, rowIndex) =>
                    row.map((cell, colIndex) => (
                      <div
                        key={`${rowIndex}-${colIndex}`}
                        className="w-16 sm:w-20 h-16 sm:h-20"
                      >
                        <Cell
                          value={cell}
                          row={rowIndex}
                          col={colIndex}
                          onClick={() => onCellClick(rowIndex, colIndex)}
                        />
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

Grid.displayName = "Grid";
