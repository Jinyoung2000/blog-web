import { style } from "@vanilla-extract/css";
import { tokens } from "@/shared/styles";

export const card = style({
  display: "block",
  padding: tokens.spacing.xl,
  border: `1px solid ${tokens.color.border.default}`,
  borderRadius: tokens.borderRadius.lg,
  textDecoration: "none",
  color: "inherit",
  backgroundColor: tokens.color.background.secondary,
  transition: `all ${tokens.transition.base}`,
  position: "relative",
  ":hover": {
    borderColor: tokens.color.border.hover,
    backgroundColor: tokens.color.background.tertiary,
  },
});

export const cardTitle = style({
  margin: `0 0 ${tokens.spacing.md} 0`,
  fontSize: tokens.fontSize["2xl"],
  fontWeight: tokens.fontWeight.bold,
  color: tokens.color.text.primary,
  lineHeight: 1.3,
});

export const cardDescription = style({
  margin: `0 0 ${tokens.spacing.lg} 0`,
  color: tokens.color.text.secondary,
  fontSize: tokens.fontSize.base,
  lineHeight: 1.6,
});

export const cardHeader = style({
  marginBottom: tokens.spacing.sm,
});

export const category = style({
  fontSize: tokens.fontSize.xs,
  fontWeight: tokens.fontWeight.bold,
  color: tokens.color.text.primary,
  padding: `${tokens.spacing.xs} ${tokens.spacing.md}`,
  backgroundColor: tokens.color.accent,
  borderRadius: tokens.borderRadius.sm,
  border: `1px solid ${tokens.color.border.hover}`,
  display: "inline-block",
  textTransform: "uppercase",
  letterSpacing: "0.5px",
});

export const meta = style({
  display: "flex",
  alignItems: "center",
  gap: tokens.spacing.sm,
  fontSize: tokens.fontSize.sm,
  color: tokens.color.text.tertiary,
  fontWeight: tokens.fontWeight.medium,
});
