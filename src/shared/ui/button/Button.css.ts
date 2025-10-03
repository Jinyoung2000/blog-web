import { style, styleVariants } from "@vanilla-extract/css";
import { tokens } from "@/shared/styles";

const baseButton = style({
  fontFamily: "inherit",
  fontSize: tokens.fontSize.base,
  fontWeight: tokens.fontWeight.medium,
  padding: `${tokens.spacing.sm} ${tokens.spacing.md}`,
  borderRadius: tokens.borderRadius.md,
  border: "none",
  cursor: "pointer",
  transition: tokens.transition.base,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: tokens.spacing.sm,
  ":disabled": {
    cursor: "not-allowed",
    opacity: 0.6,
  },
});

export const button = styleVariants({
  primary: [
    baseButton,
    {
      backgroundColor: tokens.color.primary,
      color: tokens.color.background.primary,
      ":hover:not(:disabled)": {
        backgroundColor: tokens.color.primaryHover,
      },
    },
  ],
  secondary: [
    baseButton,
    {
      backgroundColor: tokens.color.background.secondary,
      color: tokens.color.text.primary,
      border: `1px solid ${tokens.color.border.default}`,
      ":hover:not(:disabled)": {
        backgroundColor: tokens.color.background.hover,
      },
    },
  ],
  ghost: [
    baseButton,
    {
      backgroundColor: "transparent",
      color: tokens.color.text.primary,
      ":hover:not(:disabled)": {
        backgroundColor: tokens.color.background.hover,
      },
    },
  ],
});

export const size = styleVariants({
  sm: {
    fontSize: tokens.fontSize.sm,
    padding: `${tokens.spacing.xs} ${tokens.spacing.sm}`,
  },
  md: {
    fontSize: tokens.fontSize.base,
    padding: `${tokens.spacing.sm} ${tokens.spacing.md}`,
  },
  lg: {
    fontSize: tokens.fontSize.lg,
    padding: `${tokens.spacing.md} ${tokens.spacing.lg}`,
  },
});
