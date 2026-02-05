"use client";

import { useState, useRef, useEffect } from "react";
import { parseNames, getDistributionPreview } from "@/lib/import";

interface ImportModalProps {
  isOpen: boolean;
  onImport: (names: string[]) => void;
  onClose: () => void;
}

export function ImportModal({ isOpen, onImport, onClose }: ImportModalProps) {
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const names = parseNames(input);
  const preview = getDistributionPreview(names);

  useEffect(() => {
    if (isOpen && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isOpen]);

  const handleImport = () => {
    if (names.length > 0) {
      onImport(names);
      setInput("");
      onClose();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-slate-800 rounded-xl p-6 shadow-2xl max-w-lg w-full mx-4 max-h-[80vh] overflow-auto border border-slate-700 animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center">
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
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
              />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-200">
              Import Names
            </h3>
            <p className="text-sm text-slate-400">
              Names will be evenly distributed
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-400 mb-4">
          Enter names separated by newlines, commas, or tabs.
        </p>

        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="John Doe&#10;Jane Smith&#10;Bob Johnson..."
          className="w-full h-40 px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent mb-4 resize-none font-mono text-sm transition-all"
        />

        {names.length > 0 && (
          <div className="mb-4 p-4 bg-slate-900/50 rounded-lg border border-slate-700">
            <p className="font-medium text-sm mb-3 text-slate-300 flex items-center gap-2">
              <svg
                className="w-4 h-4 text-emerald-400"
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
              {names.length} name{names.length !== 1 ? "s" : ""} detected
            </p>
            <div className="text-sm text-slate-400 max-h-32 overflow-auto space-y-1">
              {preview.map(({ name, count }, i) => (
                <div
                  key={i}
                  className="flex justify-between py-1 border-b border-slate-700/50 last:border-0"
                >
                  <span className="truncate mr-2 text-slate-300">{name}</span>
                  <span className="text-slate-500 flex-shrink-0">
                    {count} box{count !== 1 ? "es" : ""}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-2 justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-slate-400 hover:bg-slate-700 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleImport}
            disabled={names.length === 0}
            className="btn btn-gold disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            Import & Distribute
          </button>
        </div>
      </div>
    </div>
  );
}
