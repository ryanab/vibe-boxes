"use client";

import { useState, useEffect, useRef } from "react";

interface EditModalProps {
  isOpen: boolean;
  currentValue: string;
  row: number;
  col: number;
  onSave: (value: string) => void;
  onClose: () => void;
}

export function EditModal({
  isOpen,
  currentValue,
  row,
  col,
  onSave,
  onClose,
}: EditModalProps) {
  const [value, setValue] = useState(currentValue);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setValue(currentValue);
  }, [currentValue, isOpen]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isOpen]);

  const handleSave = () => {
    onSave(value.trim());
    onClose();
  };

  const handleClear = () => {
    onSave("");
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSave();
    } else if (e.key === "Escape") {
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
        className="bg-slate-800 rounded-xl p-6 shadow-2xl max-w-sm w-full mx-4 border border-slate-700 animate-scaleIn"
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
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-200">Edit Cell</h3>
            <p className="text-sm text-slate-400">
              Row {row + 1}, Column {col + 1}
            </p>
          </div>
        </div>

        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter name..."
          className="input-dark mb-4"
        />

        <div className="flex gap-2 justify-end">
          <button
            onClick={handleClear}
            className="px-4 py-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
          >
            Clear
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 text-slate-400 hover:bg-slate-700 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button onClick={handleSave} className="btn btn-gold">
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
