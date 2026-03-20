"use client";

export default function RedPointsLogo({
  color = "#FFFFFF",
  width = 120,
}: {
  color?: string;
  width?: number;
}) {
  const h = width * 0.36;
  return (
    <svg
      width={width}
      height={h}
      viewBox="0 0 120 43"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Stylized asterisk / star mark */}
      <path
        d="M18 4 L22 18 L36 14 L26 24 L36 34 L22 30 L18 43 L14 30 L0 34 L10 24 L0 14 L14 18 Z"
        fill={color}
      />
      {/* RED POINTS text */}
      <text
        x="42"
        y="20"
        fontFamily="Inter, sans-serif"
        fontWeight="800"
        fontSize="12"
        fill={color}
        letterSpacing="0.5"
      >
        RED
      </text>
      <text
        x="42"
        y="36"
        fontFamily="Inter, sans-serif"
        fontWeight="800"
        fontSize="12"
        fill={color}
        letterSpacing="0.5"
      >
        POINTS
      </text>
    </svg>
  );
}
