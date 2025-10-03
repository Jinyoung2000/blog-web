import { createGlobalTheme } from "@vanilla-extract/css";

export const tokens = createGlobalTheme(":root", {
  color: {
    primary: "#3b82f6",
    primaryHover: "#2563eb",
    text: {
      primary: "#111827",
      secondary: "#6b7280",
      disabled: "#9ca3af",
    },
    border: {
      default: "#e5e7eb",
      hover: "#3b82f6",
      focus: "#3b82f6",
    },
    background: {
      primary: "#ffffff",
      secondary: "#f9fafb",
      hover: "#f3f4f6",
    },
    error: "#ef4444",
    success: "#10b981",
  },
  spacing: {
    xs: "0.25rem", // 4px
    sm: "0.5rem", // 8px
    md: "1rem", // 16px
    lg: "1.5rem", // 24px
    xl: "2rem", // 32px
    "2xl": "3rem", // 48px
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
  },
  fontWeight: {
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
  },
  borderRadius: {
    sm: "0.25rem", // 4px
    md: "0.5rem", // 8px
    lg: "0.75rem", // 12px
    full: "9999px",
  },
  transition: {
    fast: "150ms ease",
    base: "200ms ease",
    slow: "300ms ease",
  },
});
