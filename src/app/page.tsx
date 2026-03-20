"use client";

import { useState, useCallback } from "react";
import { Slide, SlideElement, TextElement, ShapeElement, SlideTheme } from "@/lib/types";
import { colors, themeColors } from "@/lib/colors";
import {
  createDefaultDeck,
  createSlideFromTemplate,
  createBlankSlide,
  duplicateSlide,
} from "@/lib/store";
import SlideCanvas from "@/components/SlideCanvas";
import SlidePanel from "@/components/SlidePanel";
import Toolbar from "@/components/Toolbar";
import ElementEditor from "@/components/ElementEditor";
import TemplatePicker from "@/components/TemplatePicker";

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

export default function SlidesBuilder() {
  const [deck, setDeck] = useState(() => createDefaultDeck());
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(
    null
  );
  const [showTemplatePicker, setShowTemplatePicker] = useState(false);

  const activeSlide = deck.slides[activeSlideIndex];
  const selectedElement = activeSlide?.elements.find(
    (el) => el.id === selectedElementId
  );

  // ── Deck operations ──────────────────────────────────────────
  const updateDeck = useCallback(
    (updater: (slides: Slide[]) => Slide[]) => {
      setDeck((d) => ({
        ...d,
        slides: updater(d.slides),
        updatedAt: new Date().toISOString(),
      }));
    },
    []
  );

  const updateActiveSlide = useCallback(
    (updater: (slide: Slide) => Slide) => {
      updateDeck((slides) =>
        slides.map((s, i) => (i === activeSlideIndex ? updater(s) : s))
      );
    },
    [activeSlideIndex, updateDeck]
  );

  // ── Slide CRUD ───────────────────────────────────────────────
  const handleAddSlideFromTemplate = (templateId: string) => {
    const newSlide = createSlideFromTemplate(templateId);
    updateDeck((slides) => {
      const next = [...slides];
      next.splice(activeSlideIndex + 1, 0, newSlide);
      return next;
    });
    setActiveSlideIndex(activeSlideIndex + 1);
    setSelectedElementId(null);
    setShowTemplatePicker(false);
  };

  const handleDeleteSlide = (index: number) => {
    if (deck.slides.length <= 1) return;
    updateDeck((slides) => slides.filter((_, i) => i !== index));
    if (activeSlideIndex >= deck.slides.length - 1) {
      setActiveSlideIndex(Math.max(0, activeSlideIndex - 1));
    }
    setSelectedElementId(null);
  };

  const handleDuplicateSlide = (index: number) => {
    const cloned = duplicateSlide(deck.slides[index]);
    updateDeck((slides) => {
      const next = [...slides];
      next.splice(index + 1, 0, cloned);
      return next;
    });
    setActiveSlideIndex(index + 1);
  };

  const handleReorderSlides = (from: number, to: number) => {
    updateDeck((slides) => {
      const next = [...slides];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
    setActiveSlideIndex(to);
  };

  // ── Element CRUD ─────────────────────────────────────────────
  const handleUpdateElement = (
    elementId: string,
    updates: Partial<SlideElement>
  ) => {
    updateActiveSlide((slide) => ({
      ...slide,
      elements: slide.elements.map((el) =>
        el.id === elementId ? ({ ...el, ...updates } as SlideElement) : el
      ),
    }));
  };

  const handleDeleteElement = (elementId: string) => {
    updateActiveSlide((slide) => ({
      ...slide,
      elements: slide.elements.filter((el) => el.id !== elementId),
    }));
    setSelectedElementId(null);
  };

  const handleAddText = () => {
    const tc = themeColors(activeSlide.theme);
    const newEl: TextElement = {
      id: uid(),
      type: "text",
      content: "New text",
      x: 80,
      y: 300,
      width: 400,
      fontSize: 20,
      fontWeight: 400,
      color: tc.text,
      align: "left",
    };
    updateActiveSlide((slide) => ({
      ...slide,
      elements: [...slide.elements, newEl],
    }));
    setSelectedElementId(newEl.id);
  };

  const handleAddShape = (shape: "rectangle" | "circle") => {
    const newEl: ShapeElement = {
      id: uid(),
      type: "shape",
      shape,
      x: 200,
      y: 200,
      width: shape === "circle" ? 120 : 200,
      height: shape === "circle" ? 120 : 100,
      fill: colors.highlight.purple,
      strokeColor: "transparent",
      strokeWidth: 0,
    };
    updateActiveSlide((slide) => ({
      ...slide,
      elements: [...slide.elements, newEl],
    }));
    setSelectedElementId(newEl.id);
  };

  const handleToggleTheme = () => {
    const newTheme: SlideTheme =
      activeSlide.theme === "dark" ? "light" : "dark";
    const oldTc = themeColors(activeSlide.theme);
    const newTc = themeColors(newTheme);
    updateActiveSlide((slide) => ({
      ...slide,
      theme: newTheme,
      elements: slide.elements.map((el) => {
        if (el.type === "text") {
          let newColor = el.color;
          if (el.color === oldTc.title) newColor = newTc.title;
          else if (el.color === oldTc.text) newColor = newTc.text;
          return { ...el, color: newColor };
        }
        return el;
      }),
    }));
  };

  // ── Export ────────────────────────────────────────────────────
  const handleExport = async () => {
    // Serialize deck as JSON for now; PDF export can be added later
    const blob = new Blob([JSON.stringify(deck, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${deck.title.replace(/\s+/g, "-").toLowerCase()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-screen flex flex-col bg-rp-bg-light">
      <Toolbar
        deckTitle={deck.title}
        onTitleChange={(title) => setDeck((d) => ({ ...d, title }))}
        currentSlide={activeSlide}
        onAddText={handleAddText}
        onAddShape={handleAddShape}
        onToggleTheme={handleToggleTheme}
        onAddSlide={() => setShowTemplatePicker(true)}
        onExport={handleExport}
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Left: Slide thumbnails */}
        <SlidePanel
          slides={deck.slides}
          activeIndex={activeSlideIndex}
          onSelect={(i) => {
            setActiveSlideIndex(i);
            setSelectedElementId(null);
          }}
          onReorder={handleReorderSlides}
          onDelete={handleDeleteSlide}
          onDuplicate={handleDuplicateSlide}
        />

        {/* Center: Canvas */}
        <div className="flex-1 flex items-center justify-center bg-rp-bg-light overflow-auto p-8">
          <SlideCanvas
            slide={activeSlide}
            scale={0.85}
            selectedElementId={selectedElementId}
            onSelectElement={setSelectedElementId}
            onUpdateElement={handleUpdateElement}
            interactive
          />
        </div>

        {/* Right: Properties panel */}
        <div className="w-[280px] bg-rp-card-light border-l border-rp-border overflow-y-auto p-4">
          {selectedElement ? (
            <ElementEditor
              element={selectedElement}
              onUpdate={handleUpdateElement}
              onDelete={handleDeleteElement}
            />
          ) : (
            <div className="space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-rp-text-light">
                Slide Properties
              </h3>
              <div className="text-sm text-rp-text-light">
                <p className="mb-2">
                  Theme:{" "}
                  <span className="font-medium text-rp-title-light capitalize">
                    {activeSlide.theme}
                  </span>
                </p>
                <p className="mb-4">
                  Elements:{" "}
                  <span className="font-medium text-rp-title-light">
                    {activeSlide.elements.length}
                  </span>
                </p>
              </div>
              <p className="text-xs text-rp-text-light/60">
                Click an element on the canvas to edit it, or use the toolbar to
                add new elements.
              </p>

              {/* Quick element list */}
              <div className="mt-4 space-y-1">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-rp-text-light mb-2">
                  Elements
                </h4>
                {activeSlide.elements.map((el) => (
                  <button
                    key={el.id}
                    onClick={() => setSelectedElementId(el.id)}
                    className="w-full text-left text-xs px-3 py-2 rounded-md hover:bg-rp-hover transition-colors flex items-center gap-2"
                  >
                    <span className="text-rp-text-light">
                      {el.type === "text" ? "T" : "■"}
                    </span>
                    <span className="text-rp-title-light truncate">
                      {el.type === "text"
                        ? (el as TextElement).content.slice(0, 30)
                        : `${(el as ShapeElement).shape}`}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Template Picker Modal */}
      {showTemplatePicker && (
        <TemplatePicker
          onSelect={handleAddSlideFromTemplate}
          onClose={() => setShowTemplatePicker(false)}
        />
      )}
    </div>
  );
}
