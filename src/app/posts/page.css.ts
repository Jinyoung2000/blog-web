import { style } from "@vanilla-extract/css";
import { tokens } from "@/shared/styles";

export const container = style({
  maxWidth: "800px",
  margin: "0 auto",
  padding: `${tokens.spacing.xl} ${tokens.spacing.md}`,
});

export const header = style({
  marginBottom: tokens.spacing["2xl"],
  textAlign: "center",
});

export const headerTitle = style({
  fontSize: tokens.fontSize["4xl"],
  fontWeight: tokens.fontWeight.bold,
  marginBottom: tokens.spacing.sm,
});

export const headerDescription = style({
  fontSize: tokens.fontSize.lg,
  color: tokens.color.text.secondary,
});
