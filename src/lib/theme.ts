import type { CSSProperties } from "react";

type ThemeCssVariables = CSSProperties & Record<`--${string}`, string>;

export const siteTheme = {
  colors: {
    background: {
      hex: "#050505",
      rgb: "5 5 5",
      hsl: "0 0% 2%"
    },
    foreground: {
      hex: "#fafafa",
      rgb: "250 250 250",
      hsl: "0 0% 98%"
    },
    surface: {
      hex: "#0b0b0d",
      rgb: "11 11 13",
      hsl: "240 8% 5%"
    },
    surfaceRaised: {
      hex: "#121214",
      rgb: "18 18 20",
      hsl: "240 5% 7%"
    },
    muted: {
      hex: "#1a1a1f",
      rgb: "26 26 31",
      hsl: "240 9% 11%"
    },
    mutedForeground: {
      hex: "#b8b7bf",
      rgb: "184 183 191",
      hsl: "240 5% 72%"
    },

    // Main Red Brand Color
    primary: {
      hex: "#ef4444",
      rgb: "239 68 68",
      hsl: "0 84% 60%"
    },

    // Light Red
    primarySoft: {
      hex: "#fca5a5",
      rgb: "252 165 165",
      hsl: "0 93% 82%"
    },

    // Deep Red
    primaryStrong: {
      hex: "#b91c1c",
      rgb: "185 28 28",
      hsl: "0 74% 42%"
    },

    border: {
      hex: "#2b2b31",
      rgb: "43 43 49",
      hsl: "240 7% 18%"
    },

    white: {
      hex: "#ffffff",
      rgb: "255 255 255",
      hsl: "0 0% 100%"
    },

    black: {
      hex: "#000000",
      rgb: "0 0 0",
      hsl: "0 0% 0%"
    }
  },

  three: {
    // Main Core Glow
    core: "#ef4444",

    // Deep Emissive Red
    coreEmissive: "#3b0909",

    // Metallic Red Accent
    orbitGold: "#ff6b6b",

    // Dark Crimson Accent
    orbitCrimson: "#7f1d1d",

    // Cool Highlight
    lightCool: "#f87171",

    // Warm Highlight
    lightWarm: "#fecaca"
  }
} as const;

export const themeCssVariables: ThemeCssVariables = {
  "--background": siteTheme.colors.background.hsl,
  "--foreground": siteTheme.colors.foreground.hsl,
  "--muted": siteTheme.colors.muted.hsl,
  "--muted-foreground": siteTheme.colors.mutedForeground.hsl,
  "--accent": siteTheme.colors.primary.hsl,
  "--accent-foreground": siteTheme.colors.white.hsl,
  "--primary": siteTheme.colors.primary.hsl,
  "--primary-foreground": siteTheme.colors.white.hsl,
  "--border": siteTheme.colors.border.hsl,
  "--input": siteTheme.colors.border.hsl,
  "--ring": siteTheme.colors.primary.hsl,
  "--theme-background-rgb": siteTheme.colors.background.rgb,
  "--theme-foreground-rgb": siteTheme.colors.foreground.rgb,
  "--theme-surface-rgb": siteTheme.colors.surface.rgb,
  "--theme-surface-raised-rgb": siteTheme.colors.surfaceRaised.rgb,
  "--theme-muted-rgb": siteTheme.colors.muted.rgb,
  "--theme-muted-foreground-rgb": siteTheme.colors.mutedForeground.rgb,
  "--theme-primary-rgb": siteTheme.colors.primary.rgb,
  "--theme-primary-soft-rgb": siteTheme.colors.primarySoft.rgb,
  "--theme-primary-strong-rgb": siteTheme.colors.primaryStrong.rgb,
  "--theme-border-rgb": siteTheme.colors.border.rgb,
  "--theme-white-rgb": siteTheme.colors.white.rgb,
  "--theme-black-rgb": siteTheme.colors.black.rgb
};
