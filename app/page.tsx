"use client";

import { useState, useRef } from "react";
import { Header } from "@/components/Header";
import { Instructions } from "@/components/Instructions";
import { Grid } from "@/components/Grid";
import { EditModal } from "@/components/EditModal";
import { ImportModal } from "@/components/ImportModal";
import { SettingsPanel } from "@/components/SettingsPanel";
import { ExportButtons } from "@/components/ExportButtons";
import { useGridState } from "@/hooks/useGridState";

export default function Home() {
  const {
    data,
    isLoaded,
    isGridFull,
    filledCount,
    updateCell,
    updateSettings,
    randomizeAll,
    toggleLock,
    importNames,
    clearGrid,
  } = useGridState();

  const gridRef = useRef<HTMLDivElement>(null);
  const [editCell, setEditCell] = useState<{ row: number; col: number } | null>(
    null
  );
  const [isImportOpen, setIsImportOpen] = useState(false);

  const handleCellClick = (row: number, col: number) => {
    setEditCell({ row, col });
  };

  const handleSaveCell = (value: string) => {
    if (editCell) {
      updateCell(editCell.row, editCell.col, value);
    }
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center gap-3 text-slate-400">
          <svg
            className="w-6 h-6 animate-spin"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
          <span>Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <Header />

        {/* Instructions */}
        <Instructions />

        {/* Settings & Export Panel */}
        <div className="card card-glow p-6 mb-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <SettingsPanel
              settings={data.settings}
              numbers={data.numbers}
              isGridFull={isGridFull}
              filledCount={filledCount}
              onUpdateSettings={updateSettings}
              onDrawNumbers={randomizeAll}
              onToggleLock={toggleLock}
              onOpenImport={() => setIsImportOpen(true)}
              onClearGrid={clearGrid}
            />
            <ExportButtons gridRef={gridRef} />
          </div>
        </div>

        {/* Grid Container */}
        <div className="card p-4 overflow-x-auto">
          <div className="flex justify-center">
            <Grid ref={gridRef} data={data} onCellClick={handleCellClick} />
          </div>
        </div>

        {/* Footer hint */}
        <div className="mt-6 text-center text-sm text-slate-500">
          Click any cell to edit. Import names for automatic distribution.
        </div>
      </div>

      {/* Edit Modal */}
      <EditModal
        isOpen={editCell !== null}
        currentValue={editCell ? data.grid[editCell.row][editCell.col] : ""}
        row={editCell?.row ?? 0}
        col={editCell?.col ?? 0}
        onSave={handleSaveCell}
        onClose={() => setEditCell(null)}
      />

      {/* Import Modal */}
      <ImportModal
        isOpen={isImportOpen}
        onImport={importNames}
        onClose={() => setIsImportOpen(false)}
      />
    </main>
  );
}
