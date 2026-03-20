import { Slide, SlideElement, SlideTheme, Deck } from "./types";
import { templates } from "./templates";

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

function cloneElements(elements: SlideElement[]): SlideElement[] {
  return elements.map((el) => ({ ...el, id: uid() }));
}

export function createSlideFromTemplate(templateId: string): Slide {
  const tpl = templates.find((t) => t.id === templateId);
  if (!tpl) throw new Error(`Template ${templateId} not found`);
  return {
    id: uid(),
    theme: tpl.theme,
    elements: cloneElements(tpl.elements),
    templateId: tpl.id,
  };
}

export function createBlankSlide(theme: SlideTheme = "light"): Slide {
  return { id: uid(), theme, elements: [] };
}

export function createDefaultDeck(): Deck {
  return {
    id: uid(),
    title: "Untitled Presentation",
    slides: [createSlideFromTemplate("title-dark")],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export function duplicateSlide(slide: Slide): Slide {
  return {
    ...slide,
    id: uid(),
    elements: cloneElements(slide.elements),
  };
}
