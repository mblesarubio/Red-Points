"use client";

import { Slide } from "@/lib/types";
import SlideCanvas from "./SlideCanvas";

interface SlidePanelProps {
  slides: Slide[];
  activeIndex: number;
  onSelect: (index: number) => void;
  onReorder: (from: number, to: number) => void;
  onDelete: (index: number) => void;
  onDuplicate: (index: number) => void;
}

export default function SlidePanel({
  slides,
  activeIndex,
  onSelect,
  onDelete,
  onDuplicate,
}: SlidePanelProps) {
  return (
    <div className="w-[200px] bg-rp-card-light border-r border-rp-border flex flex-col h-full">
      <div className="px-3 py-3 border-b border-rp-border">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-rp-text-light">
          Slides ({slides.length})
        </h2>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {slides.map((slide, i) => (
          <div
            key={slide.id}
            onClick={() => onSelect(i)}
            className={`group relative rounded-lg cursor-pointer transition-all ${
              i === activeIndex
                ? "ring-2 ring-rp-purple shadow-md"
                : "hover:ring-1 hover:ring-rp-border"
            }`}
          >
            <div className="p-1">
              <SlideCanvas slide={slide} scale={0.185} />
            </div>
            <div className="absolute top-1 left-2 bg-black/50 text-white text-[10px] font-medium px-1.5 py-0.5 rounded">
              {i + 1}
            </div>
            {/* Hover actions */}
            <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity flex gap-0.5">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDuplicate(i);
                }}
                className="bg-white/90 hover:bg-white text-rp-title-light text-[10px] px-1.5 py-0.5 rounded shadow-sm"
                title="Duplicate"
              >
                ⧉
              </button>
              {slides.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(i);
                  }}
                  className="bg-white/90 hover:bg-white text-red-500 text-[10px] px-1.5 py-0.5 rounded shadow-sm"
                  title="Delete"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
