"use client";

interface NumberHeaderProps {
  numbers: number[] | null;
  direction: "row" | "col";
}

export function NumberHeader({ numbers, direction }: NumberHeaderProps) {
  const items = numbers || Array(10).fill(null);

  if (direction === "col") {
    return (
      <div className="grid grid-cols-10 gap-0 ml-10">
        {items.map((num, i) => (
          <div
            key={i}
            className="aspect-square w-full flex items-center justify-center font-bold text-sm sm:text-base bg-blue-100 border border-gray-300"
          >
            {num !== null ? num : "?"}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-0">
      {items.map((num, i) => (
        <div
          key={i}
          className="aspect-square w-10 flex items-center justify-center font-bold text-sm sm:text-base bg-green-100 border border-gray-300"
        >
          {num !== null ? num : "?"}
        </div>
      ))}
    </div>
  );
}
