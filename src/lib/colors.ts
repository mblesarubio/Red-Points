/** Red Points 2025 Color Library */

export const colors = {
  surfaces: {
    bgDark: "#1A1926",
    bgLight: "#F5F5F5",
    cardDark: "#292830",
    cardLight: "#FFFFFF",
  },
  highlight: {
    purple: "#5D2EE6",
    plum: "#783291",
    orange: "#FF9B63",
  },
  texts: {
    titleLight: "#1A1926",
    textLight: "#5C5B66",
    titleDark: "#FFFFFF",
    textDark: "#D3D3D3",
  },
} as const;

export const gradients = {
  highlight: `linear-gradient(135deg, ${colors.highlight.purple}, ${colors.highlight.plum}, ${colors.highlight.orange})`,
  highlightReverse: `linear-gradient(135deg, ${colors.highlight.orange}, ${colors.highlight.plum}, ${colors.highlight.purple})`,
} as const;

export function themeColors(theme: "dark" | "light") {
  return {
    bg: theme === "dark" ? colors.surfaces.bgDark : colors.surfaces.bgLight,
    card:
      theme === "dark" ? colors.surfaces.cardDark : colors.surfaces.cardLight,
    title:
      theme === "dark" ? colors.texts.titleDark : colors.texts.titleLight,
    text: theme === "dark" ? colors.texts.textDark : colors.texts.textLight,
  };
}
