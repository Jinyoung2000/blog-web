import { style } from "@vanilla-extract/css";
import { tokens } from "@/shared/styles";

export const header = style({
  borderBottom: `1px solid ${tokens.color.border.default}`,
  backgroundColor: tokens.color.background.glass,
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  position: "sticky",
  top: 0,
  zIndex: 100,
  boxShadow: tokens.shadow.sm,
});

export const container = style({
  maxWidth: "1200px",
  margin: "0 auto",
  padding: `${tokens.spacing.lg} ${tokens.spacing.xl}`,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
});

export const logo = style({
  fontSize: tokens.fontSize["2xl"],
  fontWeight: tokens.fontWeight.extrabold,
  color: tokens.color.text.primary,
  textDecoration: "none",
  transition: tokens.transition.base,
  fontFamily: "var(--font-geist-mono)",
  letterSpacing: "-0.02em",
  ":hover": {
    color: tokens.color.text.secondary,
  },
});

export const nav = style({
  display: "flex",
  alignItems: "center",
  gap: tokens.spacing.xl,
});

export const navLink = style({
  fontSize: tokens.fontSize.base,
  color: tokens.color.text.secondary,
  textDecoration: "none",
  fontWeight: tokens.fontWeight.medium,
  transition: tokens.transition.fast,
  position: "relative",
  padding: `${tokens.spacing.xs} ${tokens.spacing.sm}`,
  ":hover": {
    color: tokens.color.text.primary,
  },
});

export const authSection = style({
  display: "flex",
  alignItems: "center",
  gap: tokens.spacing.md,
});

export const userInfo = style({
  display: "flex",
  alignItems: "center",
  gap: tokens.spacing.sm,
  padding: `${tokens.spacing.sm} ${tokens.spacing.md}`,
  backgroundColor: tokens.color.background.secondary,
  borderRadius: tokens.borderRadius.lg,
});

export const userName = style({
  fontSize: tokens.fontSize.sm,
  color: tokens.color.text.primary,
  fontWeight: tokens.fontWeight.semibold,
});

export const adminBadge = style({
  fontSize: tokens.fontSize.xs,
  padding: `${tokens.spacing.xs} ${tokens.spacing.sm}`,
  backgroundColor: tokens.color.accent,
  color: tokens.color.text.primary,
  borderRadius: tokens.borderRadius.sm,
  fontWeight: tokens.fontWeight.bold,
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  border: `1px solid ${tokens.color.border.hover}`,
});
