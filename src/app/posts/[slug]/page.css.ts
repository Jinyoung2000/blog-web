import { style } from "@vanilla-extract/css";
import { tokens } from "@/shared/styles";

export const article = style({
  maxWidth: "800px",
  margin: "0 auto",
  padding: `${tokens.spacing["2xl"]} ${tokens.spacing.md}`,
});

export const header = style({
  marginBottom: tokens.spacing["3xl"],
  paddingBottom: tokens.spacing["2xl"],
  borderBottom: `1px solid ${tokens.color.border.default}`,
  textAlign: "center",
});

export const title = style({
  fontSize: tokens.fontSize["4xl"],
  fontWeight: tokens.fontWeight.extrabold,
  marginBottom: tokens.spacing.lg,
  lineHeight: 1.2,
  color: tokens.color.text.primary,
  fontFamily: "var(--font-geist-mono)",
  letterSpacing: "-0.02em",
});

export const meta = style({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: tokens.spacing.sm,
  fontSize: tokens.fontSize.sm,
  color: tokens.color.text.tertiary,
});
