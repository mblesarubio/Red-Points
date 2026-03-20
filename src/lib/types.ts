export type SlideTheme = "dark" | "light";

export interface TextElement {
  id: string;
  type: "text";
  content: string;
  x: number;
  y: number;
  width: number;
  fontSize: number;
  fontWeight: number;
  color: string;
  align: "left" | "center" | "right";
}

export interface ImageElement {
  id: string;
  type: "image";
  src: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ShapeElement {
  id: string;
  type: "shape";
  shape: "rectangle" | "circle" | "line";
  x: number;
  y: number;
  width: number;
  height: number;
  fill: string;
  strokeColor: string;
  strokeWidth: number;
}

export type SlideElement = TextElement | ImageElement | ShapeElement;

export interface Slide {
  id: string;
  theme: SlideTheme;
  elements: SlideElement[];
  templateId?: string;
}

export interface Deck {
  id: string;
  title: string;
  slides: Slide[];
  createdAt: string;
  updatedAt: string;
}

export interface SlideTemplate {
  id: string;
  name: string;
  description: string;
  category: "title" | "content" | "section" | "comparison" | "closing";
  theme: SlideTheme;
  elements: SlideElement[];
  thumbnail?: string;
}
