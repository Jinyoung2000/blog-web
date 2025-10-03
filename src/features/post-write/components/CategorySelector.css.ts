import { style } from "@vanilla-extract/css";
import { tokens } from "@/shared/styles";

export const field = style({
  display: "flex",
  flexDirection: "column",
  gap: tokens.spacing.md,
});

export const label = style({
  fontWeight: tokens.fontWeight.semibold,
  color: tokens.color.text.primary,
  fontSize: tokens.fontSize.sm,
});
