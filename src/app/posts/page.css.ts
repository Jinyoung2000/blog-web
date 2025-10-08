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
