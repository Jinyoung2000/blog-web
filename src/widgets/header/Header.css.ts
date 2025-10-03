import { style } from "@vanilla-extract/css";
import { tokens } from "@/shared/styles";

export const header = style({
  borderBottom: `1px solid ${tokens.color.border.default}`,
  backgroundColor: tokens.color.background.primary,
  position: "sticky",
  top: 0,
  zIndex: 100,
});

export const container = style({
  maxWidth: "1200px",
  margin: "0 auto",
  padding: `${tokens.spacing.md} ${tokens.spacing.lg}`,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
});

export const logo = style({
  fontSize: tokens.fontSize.xl,
  fontWeight: tokens.fontWeight.bold,
  color: tokens.color.text.primary,
  textDecoration: "none",
  ":hover": {
    color: tokens.color.primary,
  },
});

export const nav = style({
  display: "flex",
  alignItems: "center",
  gap: tokens.spacing.lg,
});

export const navLink = style({
  fontSize: tokens.fontSize.base,
  color: tokens.color.text.secondary,
  textDecoration: "none",
  transition: tokens.transition.fast,
  ":hover": {
    color: tokens.color.text.primary,
  },
});
