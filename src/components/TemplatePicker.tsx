"use client";

import { templates } from "@/lib/templates";
import { SlideTemplate } from "@/lib/types";
import SlideCanvas from "./SlideCanvas";
import { createSlideFromTemplate } from "@/lib/store";

interface TemplatePickerProps {
  onSelect: (templateId: string) => void;
  onClose: () => void;
}

const categories = [
  { key: "title", label: "Title" },
  { key: "section", label: "Section" },
  { key: "content", label: "Content" },
  { key: "comparison", label: "Comparison" },
  { key: "closing", label: "Closing" },
] as const;

export default function TemplatePicker({
  onSelect,
  onClose,
}: TemplatePickerProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-rp-card-light rounded-xl shadow-2xl w-[800px] max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-rp-border">
          <h2 className="text-xl font-semibold text-rp-title-light">
            Add Slide from Template
          </h2>
          <button
            onClick={onClose}
            className="text-rp-text-light hover:text-rp-title-light text-xl leading-none px-2"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-6">
          {categories.map(({ key, label }) => {
            const tpls = templates.filter(
              (t: SlideTemplate) => t.category === key
            );
            if (tpls.length === 0) return null;
            return (
              <div key={key} className="mb-8">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-rp-text-light mb-3">
                  {label}
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  {tpls.map((tpl: SlideTemplate) => {
                    const previewSlide = createSlideFromTemplate(tpl.id);
                    return (
                      <button
                        key={tpl.id}
                        onClick={() => onSelect(tpl.id)}
                        className="group text-left rounded-lg border-2 border-transparent hover:border-rp-purple transition-colors overflow-hidden"
                      >
                        <div className="rounded-t overflow-hidden">
                          <SlideCanvas slide={previewSlide} scale={0.23} />
                        </div>
                        <div className="p-2">
                          <p className="text-xs font-medium text-rp-title-light truncate">
                            {tpl.name}
                          </p>
                          <p className="text-[10px] text-rp-text-light truncate">
                            {tpl.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
