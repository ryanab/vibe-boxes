"use client";

import { exportAsImage, exportAsPDF } from "@/lib/export";

interface ExportButtonsProps {
  gridRef: React.RefObject<HTMLDivElement | null>;
}

export function ExportButtons({ gridRef }: ExportButtonsProps) {
  const handleExportPNG = async () => {
    if (gridRef.current) {
      await exportAsImage(gridRef.current);
    }
  };

  const handleExportPDF = async () => {
    if (gridRef.current) {
      await exportAsPDF(gridRef.current);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <svg
          className="w-5 h-5 text-amber-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
          />
        </svg>
        <h3 className="font-semibold text-slate-200">Export & Share</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        <button onClick={handleExportPNG} className="btn btn-emerald">
          <span className="flex items-center gap-2">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            Export as PNG
          </span>
        </button>
        <button onClick={handleExportPDF} className="btn btn-secondary">
          <span className="flex items-center gap-2">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
              />
            </svg>
            Export as PDF
          </span>
        </button>
      </div>
      <p className="text-sm text-slate-500">
        Download your grid to share with players
      </p>
    </div>
  );
}
