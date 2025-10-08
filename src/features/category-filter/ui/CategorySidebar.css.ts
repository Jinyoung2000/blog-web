import { style } from "@vanilla-extract/css";
import { tokens } from "@/shared/styles";

export const sidebar = style({
  position: "sticky",
  top: "100px",
  height: "fit-content",
  "@media": {
    "(max-width: 768px)": {
      position: "static",
    },
  },
});

export const sidebarTitle = style({
  fontSize: tokens.fontSize.sm,
  fontWeight: tokens.fontWeight.bold,
  color: tokens.color.text.tertiary,
  textTransform: "uppercase",
  letterSpacing: "0.05em",
  marginBottom: tokens.spacing.md,
});

export const categoryList = style({
  listStyle: "none",
  display: "flex",
  flexDirection: "column",
  gap: tokens.spacing.xs,
});

export const categoryItem = style({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: `${tokens.spacing.sm} ${tokens.spacing.md}`,
  fontSize: tokens.fontSize.sm,
  color: tokens.color.text.secondary,
  textDecoration: "none",
  borderRadius: tokens.borderRadius.sm,
  transition: `all ${tokens.transition.fast}`,
  border: `1px solid transparent`,
  ":hover": {
    color: tokens.color.text.primary,
    backgroundColor: tokens.color.background.secondary,
    borderColor: tokens.color.border.default,
  },
});

export const categoryItemActive = style({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: `${tokens.spacing.sm} ${tokens.spacing.md}`,
  fontSize: tokens.fontSize.sm,
  color: tokens.color.text.primary,
  textDecoration: "none",
  borderRadius: tokens.borderRadius.sm,
  backgroundColor: tokens.color.accent,
  border: `1px solid ${tokens.color.border.hover}`,
  fontWeight: tokens.fontWeight.semibold,
});

export const categoryName = style({
  flex: 1,
});

export const categoryCount = style({
  fontSize: tokens.fontSize.xs,
  color: tokens.color.text.tertiary,
  fontFamily: "var(--font-geist-mono)",
});
