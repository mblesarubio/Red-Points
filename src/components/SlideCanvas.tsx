"use client";

import { Slide, SlideElement, TextElement, ShapeElement } from "@/lib/types";
import { themeColors, colors, gradients } from "@/lib/colors";
import RedPointsLogo from "./RedPointsLogo";

const SLIDE_W = 960;
const SLIDE_H = 540;

interface SlideCanvasProps {
  slide: Slide;
  scale?: number;
  selectedElementId?: string | null;
  onSelectElement?: (id: string | null) => void;
  onUpdateElement?: (id: string, updates: Partial<SlideElement>) => void;
  interactive?: boolean;
}

function GradientDefs() {
  return (
    <defs>
      <linearGradient id="rp-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor={colors.highlight.purple} />
        <stop offset="50%" stopColor={colors.highlight.plum} />
        <stop offset="100%" stopColor={colors.highlight.orange} />
      </linearGradient>
    </defs>
  );
}

function renderShape(el: ShapeElement) {
  const fill = el.fill === "url(#rp-gradient)" ? "url(#rp-gradient)" : el.fill;
  if (el.shape === "circle") {
    const rx = el.width / 2;
    const ry = el.height / 2;
    return (
      <ellipse
        key={el.id}
        cx={el.x + rx}
        cy={el.y + ry}
        rx={rx}
        ry={ry}
        fill={fill}
        stroke={el.strokeColor}
        strokeWidth={el.strokeWidth}
      />
    );
  }
  if (el.shape === "line") {
    return (
      <line
        key={el.id}
        x1={el.x}
        y1={el.y}
        x2={el.x + el.width}
        y2={el.y + el.height}
        stroke={el.strokeColor || fill}
        strokeWidth={el.strokeWidth || 2}
      />
    );
  }
  return (
    <rect
      key={el.id}
      x={el.x}
      y={el.y}
      width={el.width}
      height={el.height}
      fill={fill}
      rx={4}
      stroke={el.strokeColor}
      strokeWidth={el.strokeWidth}
    />
  );
}

function renderText(el: TextElement) {
  const lines = el.content.split("\n");
  const lineHeight = el.fontSize * 1.45;
  let textAnchor: "start" | "middle" | "end" = "start";
  let dx = 0;
  if (el.align === "center") {
    textAnchor = "middle";
    dx = el.width / 2;
  } else if (el.align === "right") {
    textAnchor = "end";
    dx = el.width;
  }

  return (
    <text
      key={el.id}
      x={el.x + dx}
      y={el.y + el.fontSize}
      fontFamily="Inter, sans-serif"
      fontSize={el.fontSize}
      fontWeight={el.fontWeight}
      fill={el.color}
      textAnchor={textAnchor}
    >
      {lines.map((line, i) => (
        <tspan key={i} x={el.x + dx} dy={i === 0 ? 0 : lineHeight}>
          {line || "\u00A0"}
        </tspan>
      ))}
    </text>
  );
}

export default function SlideCanvas({
  slide,
  scale = 1,
  selectedElementId,
  onSelectElement,
  interactive = false,
}: SlideCanvasProps) {
  const tc = themeColors(slide.theme);

  return (
    <div
      style={{
        width: SLIDE_W * scale,
        height: SLIDE_H * scale,
        flexShrink: 0,
      }}
      className="relative shadow-lg"
    >
      <svg
        viewBox={`0 0 ${SLIDE_W} ${SLIDE_H}`}
        width={SLIDE_W * scale}
        height={SLIDE_H * scale}
        xmlns="http://www.w3.org/2000/svg"
        onClick={(e) => {
          if (interactive && e.target === e.currentTarget && onSelectElement) {
            onSelectElement(null);
          }
        }}
      >
        <GradientDefs />
        {/* Background */}
        <rect width={SLIDE_W} height={SLIDE_H} fill={tc.bg} />

        {/* Elements */}
        {slide.elements.map((el) => {
          const isSelected = el.id === selectedElementId;
          return (
            <g
              key={el.id}
              className={interactive ? "cursor-pointer" : ""}
              onClick={(e) => {
                if (interactive && onSelectElement) {
                  e.stopPropagation();
                  onSelectElement(el.id);
                }
              }}
            >
              {el.type === "shape" && renderShape(el)}
              {el.type === "text" && renderText(el)}
              {isSelected && interactive && (
                <rect
                  x={el.x - 2}
                  y={el.y - 2}
                  width={(el as TextElement).width + 4 || 104}
                  height={
                    el.type === "text"
                      ? el.content.split("\n").length * el.fontSize * 1.45 +
                        10
                      : (el as ShapeElement).height + 4
                  }
                  fill="none"
                  stroke={colors.highlight.purple}
                  strokeWidth={2}
                  strokeDasharray="6 3"
                  rx={2}
                />
              )}
            </g>
          );
        })}

        {/* Logo watermark bottom-right */}
        <g transform={`translate(${SLIDE_W - 140}, ${SLIDE_H - 45})`} opacity={0.5}>
          <text
            x="0"
            y="10"
            fontFamily="Inter, sans-serif"
            fontWeight="800"
            fontSize="9"
            fill={tc.title}
            letterSpacing="0.5"
            opacity="0.4"
          >
            RED POINTS
          </text>
        </g>
      </svg>
    </div>
  );
}

export { SLIDE_W, SLIDE_H };
