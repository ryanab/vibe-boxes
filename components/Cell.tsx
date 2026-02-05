"use client";

interface CellProps {
  value: string;
  row: number;
  col: number;
  onClick: () => void;
}

// Using inline styles with hex colors for html2canvas compatibility
const colors = {
  white: "#ffffff",
  gray50: "#f9fafb",
  gray100: "#f3f4f6",
  gray200: "#e5e7eb",
  gray900: "#111827",
};

export function Cell({ value, onClick }: CellProps) {
  const isEmpty = !value || value.trim() === "";

  // Use smaller font for longer names
  const isLongName = value && value.length > 10;

  return (
    <button
      onClick={onClick}
      className={`w-full h-full flex items-center justify-center font-medium cursor-pointer overflow-hidden p-1 text-center leading-tight transition-all duration-150 hover:scale-[1.02] ${
        isLongName ? "text-xs" : "text-sm"
      }`}
      style={{
        backgroundColor: isEmpty ? colors.gray50 : colors.white,
        border: `1px solid ${colors.gray200}`,
        color: colors.gray900,
        boxShadow: isEmpty
          ? "inset 0 1px 3px rgba(0,0,0,0.06)"
          : "inset 0 1px 2px rgba(0,0,0,0.04)",
      }}
      title={value}
    >
      <span className="break-words w-full">{value}</span>
    </button>
  );
}
