"use client";

import { BoxesData } from "@/types";

interface SettingsPanelProps {
  settings: BoxesData["settings"];
  numbers: BoxesData["numbers"];
  isGridFull: boolean;
  filledCount: number;
  onUpdateSettings: (settings: Partial<BoxesData["settings"]>) => void;
  onDrawNumbers: () => void;
  onToggleLock: () => void;
  onOpenImport: () => void;
  onClearGrid: () => void;
}

export function SettingsPanel({
  settings,
  numbers,
  isGridFull,
  filledCount,
  onUpdateSettings,
  onDrawNumbers,
  onToggleLock,
  onOpenImport,
  onClearGrid,
}: SettingsPanelProps) {
  const hasNumbers = numbers.rows !== null || numbers.cols !== null;
  const canRandomize = isGridFull && !numbers.locked;
  const canLock = hasNumbers;
  const progressPercent = (filledCount / 100) * 100;

  return (
    <div className="space-y-6">
      {/* Team Names */}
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
              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <h3 className="font-semibold text-slate-200">Team Names</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm text-slate-400 mb-1.5">
              Home Team (Top)
            </label>
            <input
              type="text"
              value={settings.homeTeam}
              onChange={(e) => onUpdateSettings({ homeTeam: e.target.value })}
              className="input-dark"
              placeholder="Home Team"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1.5">
              Away Team (Left)
            </label>
            <input
              type="text"
              value={settings.awayTeam}
              onChange={(e) => onUpdateSettings({ awayTeam: e.target.value })}
              className="input-dark"
              placeholder="Away Team"
            />
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-400">Grid Progress</span>
          <span className="text-slate-300 font-medium">{filledCount}/100</span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-bar-fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        {isGridFull && (
          <p className="text-sm text-emerald-400 flex items-center gap-1.5">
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
                d="M5 13l4 4L19 7"
              />
            </svg>
            All boxes filled!
          </p>
        )}
      </div>

      {/* Number Randomization */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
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
                d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14"
              />
            </svg>
            <h3 className="font-semibold text-slate-200">Numbers</h3>
          </div>
          {canLock && (
            <button
              onClick={onToggleLock}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-all ${
                numbers.locked
                  ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                  : "bg-slate-700 text-slate-300 hover:bg-slate-600"
              }`}
            >
              {numbers.locked ? (
                <>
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
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                  Locked
                </>
              ) : (
                <>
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
                      d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z"
                    />
                  </svg>
                  Lock
                </>
              )}
            </button>
          )}
        </div>

        <button
          onClick={onDrawNumbers}
          disabled={!canRandomize}
          className="btn btn-gold w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          style={{
            boxShadow: canRandomize
              ? "0 0 20px rgba(251, 191, 36, 0.3)"
              : "none",
          }}
        >
          <span className="flex items-center justify-center gap-2">
            <svg
              className="w-5 h-5"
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
            Draw Numbers
          </span>
        </button>

        {!isGridFull && (
          <p className="text-sm text-slate-400">
            Fill all boxes before drawing numbers
          </p>
        )}
        {isGridFull && numbers.locked && (
          <p className="text-sm text-amber-400">
            Numbers are locked. Unlock to redraw.
          </p>
        )}
      </div>

      {/* Grid Management */}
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
              d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"
            />
          </svg>
          <h3 className="font-semibold text-slate-200">Grid</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={onOpenImport} className="btn btn-blue">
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
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                />
              </svg>
              Import Names
            </span>
          </button>
          <button onClick={onClearGrid} className="btn btn-red">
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
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
              Clear Grid
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
