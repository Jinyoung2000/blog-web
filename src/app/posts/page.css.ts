import { style } from "@vanilla-extract/css";
import { tokens } from "@/shared/styles";

export const container = style({
  maxWidth: "1200px",
  margin: "0 auto",
  padding: `${tokens.spacing.xl} ${tokens.spacing.md}`,
});

export const header = style({
  marginBottom: tokens.spacing["2xl"],
  textAlign: "center",
});

export const content = style({
  display: "grid",
  gridTemplateColumns: "240px 1fr",
  gap: tokens.spacing["2xl"],
  "@media": {
    "(max-width: 768px)": {
      gridTemplateColumns: "1fr",
    },
  },
});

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

export const main = style({
  minWidth: 0,
});

export const headerTitle = style({
  fontSize: tokens.fontSize["4xl"],
  fontWeight: tokens.fontWeight.extrabold,
  marginBottom: tokens.spacing.sm,
  color: tokens.color.text.primary,
  fontFamily: "var(--font-geist-mono)",
  letterSpacing: "-0.02em",
});

export const headerDescription = style({
  fontSize: tokens.fontSize.lg,
  color: tokens.color.text.secondary,
});
