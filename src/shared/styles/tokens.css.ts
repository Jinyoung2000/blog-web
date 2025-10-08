import { createGlobalTheme, createGlobalThemeContract } from "@vanilla-extract/css";

const colorVars = createGlobalThemeContract({
  primary: "color-primary",
  primaryHover: "color-primary-hover",
  primaryLight: "color-primary-light",
  accent: "color-accent",
  accentHover: "color-accent-hover",
  text: {
    primary: "color-text-primary",
    secondary: "color-text-secondary",
    tertiary: "color-text-tertiary",
    disabled: "color-text-disabled",
  },
  border: {
    default: "color-border-default",
    hover: "color-border-hover",
    focus: "color-border-focus",
  },
  background: {
    primary: "color-bg-primary",
    secondary: "color-bg-secondary",
    tertiary: "color-bg-tertiary",
    hover: "color-bg-hover",
    glass: "color-bg-glass",
  },
  error: "color-error",
  success: "color-success",
  warning: "color-warning",
  info: "color-info",
});

export const tokens = createGlobalTheme(":root", {
  color: {
    primary: "var(--color-text-primary)",
    primaryHover: "#09090b",
    primaryLight: "#27272a",
    accent: "var(--color-accent)",
    accentHover: "#d4d4d8",
    text: {
      primary: "var(--color-text-primary)",
      secondary: "var(--color-text-secondary)",
      tertiary: "var(--color-text-tertiary)",
      disabled: "#a1a1aa",
    },
    border: {
      default: "var(--color-border-default)",
      hover: "var(--color-border-hover)",
      focus: "#a1a1aa",
    },
    background: {
      primary: "var(--color-bg-primary)",
      secondary: "var(--color-bg-secondary)",
      tertiary: "var(--color-bg-tertiary)",
      hover: "var(--color-bg-hover)",
      glass: "var(--color-bg-glass)",
    },
    error: "#ef4444",
    success: "#22c55e",
    warning: "#f59e0b",
    info: "#71717a",
  },
  spacing: {
    xs: "0.25rem", // 4px
    sm: "0.5rem", // 8px
    md: "1rem", // 16px
    lg: "1.5rem", // 24px
    xl: "2rem", // 32px
    "2xl": "3rem", // 48px
    "3xl": "4rem", // 64px
    "4xl": "6rem", // 96px
  },
  fontSize: {
    xs: "0.75rem", // 12px
    sm: "0.875rem", // 14px
    base: "1rem", // 16px
    lg: "1.125rem", // 18px
    xl: "1.25rem", // 20px
    "2xl": "1.5rem", // 24px
    "3xl": "2rem", // 32px
    "4xl": "2.5rem", // 40px
    "5xl": "3rem", // 48px
  },
  fontWeight: {
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
    extrabold: "800",
  },
  borderRadius: {
    sm: "0.375rem", // 6px
    md: "0.5rem", // 8px
    lg: "0.75rem", // 12px
    xl: "1rem", // 16px
    "2xl": "1.5rem", // 24px
    full: "9999px",
  },
  transition: {
    fast: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
    base: "200ms cubic-bezier(0.4, 0, 0.2, 1)",
    slow: "300ms cubic-bezier(0.4, 0, 0.2, 1)",
  },
  shadow: {
    sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
    base: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
    md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
    lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    xl: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    "2xl": "0 25px 50px -12px rgb(0 0 0 / 0.25)",
  },
});
