import { style } from "@vanilla-extract/css";
import { tokens } from "@/shared/styles";

export const card = style({
  display: "block",
  padding: tokens.spacing.lg,
  border: `1px solid ${tokens.color.border.default}`,
  borderRadius: tokens.borderRadius.md,
  textDecoration: "none",
  color: "inherit",
  transition: tokens.transition.base,
  ":hover": {
    borderColor: tokens.color.border.hover,
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
  },
});

export const cardTitle = style({
  margin: `0 0 ${tokens.spacing.sm} 0`,
  fontSize: tokens.fontSize["2xl"],
  fontWeight: tokens.fontWeight.semibold,
});

export const cardDescription = style({
  margin: `0 0 ${tokens.spacing.md} 0`,
  color: tokens.color.text.secondary,
});

export const meta = style({
  display: "flex",
  alignItems: "center",
  fontSize: tokens.fontSize.sm,
  color: tokens.color.text.secondary,
  marginBottom: tokens.spacing.md,
});

export const tags = style({
  display: "flex",
  gap: tokens.spacing.sm,
  flexWrap: "wrap",
});

export const tag = style({
  fontSize: tokens.fontSize.sm,
  color: tokens.color.primary,
  padding: `${tokens.spacing.xs} ${tokens.spacing.sm}`,
  backgroundColor: "#eff6ff",
  borderRadius: tokens.borderRadius.sm,
});
