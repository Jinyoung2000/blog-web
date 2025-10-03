import { style } from "@vanilla-extract/css";
import { tokens } from "@/shared/styles";

export const overlay = style({
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000,
});

export const content = style({
  backgroundColor: tokens.color.background.primary,
  borderRadius: tokens.borderRadius.lg,
  padding: tokens.spacing.xl,
  maxWidth: "500px",
  width: "90%",
  maxHeight: "90vh",
  overflowY: "auto",
  position: "relative",
});

export const header = style({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: tokens.spacing.lg,
});

export const title = style({
  fontSize: tokens.fontSize["2xl"],
  fontWeight: tokens.fontWeight.bold,
  color: tokens.color.text.primary,
  margin: 0,
});

export const closeButton = style({
  background: "none",
  border: "none",
  fontSize: tokens.fontSize["2xl"],
  color: tokens.color.text.secondary,
  cursor: "pointer",
  padding: tokens.spacing.xs,
  lineHeight: 1,
  transition: tokens.transition.fast,
  ":hover": {
    color: tokens.color.text.primary,
  },
});

export const body = style({
  color: tokens.color.text.primary,
});
