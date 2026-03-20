"use client";

import { Slide, SlideTheme, TextElement } from "@/lib/types";
import { colors } from "@/lib/colors";

interface ToolbarProps {
  deckTitle: string;
  onTitleChange: (title: string) => void;
  currentSlide: Slide;
  onAddText: () => void;
  onAddShape: (shape: "rectangle" | "circle") => void;
  onToggleTheme: () => void;
  onAddSlide: () => void;
  onExport: () => void;
}

export default function Toolbar({
  deckTitle,
  onTitleChange,
  currentSlide,
  onAddText,
  onAddShape,
  onToggleTheme,
  onAddSlide,
  onExport,
}: ToolbarProps) {
  return (
    <header className="h-14 bg-rp-card-light border-b border-rp-border flex items-center px-4 gap-3 shrink-0">
      {/* Logo area */}
      <div className="flex items-center gap-2 mr-4">
        <div
          className="w-8 h-8 rounded-md flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${colors.highlight.purple}, ${colors.highlight.plum})`,
          }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 36 43"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M18 4 L22 18 L36 14 L26 24 L36 34 L22 30 L18 43 L14 30 L0 34 L10 24 L0 14 L14 18 Z"
              fill="white"
            />
          </svg>
        </div>
      </div>

      {/* Title */}
      <input
        type="text"
        value={deckTitle}
        onChange={(e) => onTitleChange(e.target.value)}
        className="text-sm font-semibold text-rp-title-light bg-transparent border-none outline-none hover:bg-rp-hover focus:bg-rp-hover px-2 py-1 rounded-md transition-colors min-w-[200px]"
      />

      {/* Spacer */}
      <div className="flex-1" />

      {/* Tools */}
      <div className="flex items-center gap-1.5">
        <button
          onClick={onAddText}
          className="text-xs font-medium text-rp-text-light hover:text-rp-title-light hover:bg-rp-hover px-3 py-1.5 rounded-md transition-colors"
          title="Add text element"
        >
          T Text
        </button>
        <button
          onClick={() => onAddShape("rectangle")}
          className="text-xs font-medium text-rp-text-light hover:text-rp-title-light hover:bg-rp-hover px-3 py-1.5 rounded-md transition-colors"
          title="Add rectangle"
        >
          ▬ Rect
        </button>
        <button
          onClick={() => onAddShape("circle")}
          className="text-xs font-medium text-rp-text-light hover:text-rp-title-light hover:bg-rp-hover px-3 py-1.5 rounded-md transition-colors"
          title="Add circle"
        >
          ● Circle
        </button>

        <div className="w-px h-6 bg-rp-border mx-1" />

        <button
          onClick={onToggleTheme}
          className="text-xs font-medium text-rp-text-light hover:text-rp-title-light hover:bg-rp-hover px-3 py-1.5 rounded-md transition-colors"
          title="Toggle slide theme"
        >
          {currentSlide.theme === "dark" ? "☀ Light" : "● Dark"}
        </button>

        <div className="w-px h-6 bg-rp-border mx-1" />

        <button
          onClick={onAddSlide}
          className="text-xs font-medium bg-rp-purple text-white hover:bg-rp-purple/90 px-4 py-1.5 rounded-md transition-colors"
        >
          + Add Slide
        </button>

        <button
          onClick={onExport}
          className="text-xs font-medium border border-rp-purple text-rp-purple hover:bg-rp-selected px-4 py-1.5 rounded-md transition-colors"
        >
          Export
        </button>
      </div>
    </header>
  );
}
