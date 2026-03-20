"use client";

import { SlideElement, TextElement, ShapeElement } from "@/lib/types";
import { colors } from "@/lib/colors";

interface ElementEditorProps {
  element: SlideElement;
  onUpdate: (id: string, updates: Partial<SlideElement>) => void;
  onDelete: (id: string) => void;
}

const presetColors = [
  colors.texts.titleDark,
  colors.texts.titleLight,
  colors.texts.textDark,
  colors.texts.textLight,
  colors.highlight.purple,
  colors.highlight.plum,
  colors.highlight.orange,
  colors.surfaces.bgDark,
  colors.surfaces.cardDark,
];

export default function ElementEditor({
  element,
  onUpdate,
  onDelete,
}: ElementEditorProps) {
  if (element.type === "text") {
    const el = element as TextElement;
    return (
      <div className="space-y-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-rp-text-light">
          Text Element
        </h3>

        {/* Content */}
        <div>
          <label className="block text-xs text-rp-text-light mb-1">
            Content
          </label>
          <textarea
            value={el.content}
            onChange={(e) => onUpdate(el.id, { content: e.target.value })}
            className="w-full text-sm rounded-md border border-rp-border px-3 py-2 bg-white text-rp-title-light resize-none focus:outline-none focus:ring-2 focus:ring-rp-purple"
            rows={4}
          />
        </div>

        {/* Font Size */}
        <div className="flex gap-3">
          <div className="flex-1">
            <label className="block text-xs text-rp-text-light mb-1">
              Font Size
            </label>
            <input
              type="number"
              value={el.fontSize}
              onChange={(e) =>
                onUpdate(el.id, { fontSize: Number(e.target.value) })
              }
              className="w-full text-sm rounded-md border border-rp-border px-3 py-1.5 bg-white text-rp-title-light focus:outline-none focus:ring-2 focus:ring-rp-purple"
              min={8}
              max={120}
            />
          </div>
          <div className="flex-1">
            <label className="block text-xs text-rp-text-light mb-1">
              Font Weight
            </label>
            <select
              value={el.fontWeight}
              onChange={(e) =>
                onUpdate(el.id, { fontWeight: Number(e.target.value) })
              }
              className="w-full text-sm rounded-md border border-rp-border px-3 py-1.5 bg-white text-rp-title-light focus:outline-none focus:ring-2 focus:ring-rp-purple"
            >
              <option value={400}>Regular</option>
              <option value={500}>Medium</option>
              <option value={600}>Semibold</option>
              <option value={700}>Bold</option>
              <option value={800}>Extra Bold</option>
            </select>
          </div>
        </div>

        {/* Alignment */}
        <div>
          <label className="block text-xs text-rp-text-light mb-1">
            Alignment
          </label>
          <div className="flex gap-1">
            {(["left", "center", "right"] as const).map((a) => (
              <button
                key={a}
                onClick={() => onUpdate(el.id, { align: a })}
                className={`flex-1 text-xs py-1.5 rounded-md border transition-colors ${
                  el.align === a
                    ? "bg-rp-purple text-white border-rp-purple"
                    : "border-rp-border text-rp-text-light hover:bg-rp-hover"
                }`}
              >
                {a.charAt(0).toUpperCase() + a.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Color */}
        <div>
          <label className="block text-xs text-rp-text-light mb-1">
            Color
          </label>
          <div className="flex gap-1.5 flex-wrap">
            {presetColors.map((c) => (
              <button
                key={c}
                onClick={() => onUpdate(el.id, { color: c })}
                className={`w-7 h-7 rounded-md border-2 transition-transform ${
                  el.color === c
                    ? "border-rp-purple scale-110"
                    : "border-rp-border hover:scale-105"
                }`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>

        {/* Position */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-rp-text-light mb-1">X</label>
            <input
              type="number"
              value={el.x}
              onChange={(e) => onUpdate(el.id, { x: Number(e.target.value) })}
              className="w-full text-sm rounded-md border border-rp-border px-3 py-1.5 bg-white text-rp-title-light focus:outline-none focus:ring-2 focus:ring-rp-purple"
            />
          </div>
          <div>
            <label className="block text-xs text-rp-text-light mb-1">Y</label>
            <input
              type="number"
              value={el.y}
              onChange={(e) => onUpdate(el.id, { y: Number(e.target.value) })}
              className="w-full text-sm rounded-md border border-rp-border px-3 py-1.5 bg-white text-rp-title-light focus:outline-none focus:ring-2 focus:ring-rp-purple"
            />
          </div>
        </div>

        <button
          onClick={() => onDelete(el.id)}
          className="w-full text-xs text-red-500 hover:text-red-700 border border-red-200 hover:border-red-400 rounded-md py-2 transition-colors"
        >
          Delete Element
        </button>
      </div>
    );
  }

  if (element.type === "shape") {
    const el = element as ShapeElement;
    return (
      <div className="space-y-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-rp-text-light">
          Shape Element
        </h3>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-rp-text-light mb-1">
              Width
            </label>
            <input
              type="number"
              value={el.width}
              onChange={(e) =>
                onUpdate(el.id, { width: Number(e.target.value) })
              }
              className="w-full text-sm rounded-md border border-rp-border px-3 py-1.5 bg-white text-rp-title-light focus:outline-none focus:ring-2 focus:ring-rp-purple"
            />
          </div>
          <div>
            <label className="block text-xs text-rp-text-light mb-1">
              Height
            </label>
            <input
              type="number"
              value={el.height}
              onChange={(e) =>
                onUpdate(el.id, { height: Number(e.target.value) })
              }
              className="w-full text-sm rounded-md border border-rp-border px-3 py-1.5 bg-white text-rp-title-light focus:outline-none focus:ring-2 focus:ring-rp-purple"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs text-rp-text-light mb-1">Fill</label>
          <div className="flex gap-1.5 flex-wrap">
            {[...presetColors, "url(#rp-gradient)"].map((c) => (
              <button
                key={c}
                onClick={() => onUpdate(el.id, { fill: c })}
                className={`w-7 h-7 rounded-md border-2 transition-transform ${
                  el.fill === c
                    ? "border-rp-purple scale-110"
                    : "border-rp-border hover:scale-105"
                }`}
                style={{
                  background: c.includes("url")
                    ? `linear-gradient(90deg, ${colors.highlight.purple}, ${colors.highlight.plum}, ${colors.highlight.orange})`
                    : c,
                }}
              />
            ))}
          </div>
        </div>

        <button
          onClick={() => onDelete(el.id)}
          className="w-full text-xs text-red-500 hover:text-red-700 border border-red-200 hover:border-red-400 rounded-md py-2 transition-colors"
        >
          Delete Element
        </button>
      </div>
    );
  }

  return null;
}
