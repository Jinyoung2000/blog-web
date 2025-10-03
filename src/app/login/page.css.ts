import { style } from "@vanilla-extract/css";
import { tokens } from "@/shared/styles";

export const container = style({
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: tokens.color.background.secondary,
});

export const card = style({
  backgroundColor: tokens.color.background.primary,
  padding: tokens.spacing["2xl"],
  borderRadius: tokens.borderRadius.lg,
  boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
  width: "100%",
  maxWidth: "400px",
});

export const title = style({
  fontSize: tokens.fontSize["3xl"],
  fontWeight: tokens.fontWeight.bold,
  color: tokens.color.text.primary,
  marginBottom: tokens.spacing.lg,
  textAlign: "center",
});

export const form = style({
  display: "flex",
  flexDirection: "column",
  gap: tokens.spacing.lg,
});

export const error = style({
  color: tokens.color.error,
  fontSize: tokens.fontSize.sm,
  textAlign: "center",
  marginTop: tokens.spacing.sm,
});
