import { style } from "@vanilla-extract/css";
import { tokens } from "@/shared/styles";

export const container = style({
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: tokens.color.background.secondary,
  background: `radial-gradient(ellipse at top, ${tokens.color.background.tertiary} 0%, ${tokens.color.background.secondary} 100%)`,
});

export const card = style({
  backgroundColor: tokens.color.background.primary,
  padding: tokens.spacing["3xl"],
  borderRadius: tokens.borderRadius["2xl"],
  boxShadow: tokens.shadow["2xl"],
  width: "100%",
  maxWidth: "440px",
  border: `1px solid ${tokens.color.border.default}`,
  position: "relative",
  overflow: "hidden",
  "::before": {
    content: "",
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "5px",
    background: `linear-gradient(90deg, ${tokens.color.primary} 0%, ${tokens.color.accent} 100%)`,
  },
});

export const title = style({
  fontSize: tokens.fontSize["4xl"],
  fontWeight: tokens.fontWeight.extrabold,
  background: `linear-gradient(135deg, ${tokens.color.primary} 0%, ${tokens.color.accent} 100%)`,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
  marginBottom: tokens.spacing["2xl"],
  textAlign: "center",
});

export const form = style({
  display: "flex",
  flexDirection: "column",
  gap: tokens.spacing.xl,
});

export const error = style({
  color: tokens.color.error,
  fontSize: tokens.fontSize.sm,
  textAlign: "center",
  padding: tokens.spacing.md,
  backgroundColor: "rgba(239, 68, 68, 0.1)",
  borderRadius: tokens.borderRadius.md,
  border: "1px solid rgba(239, 68, 68, 0.2)",
  fontWeight: tokens.fontWeight.medium,
});

export const success = style({
  color: tokens.color.success,
  fontSize: tokens.fontSize.sm,
  textAlign: "center",
  padding: tokens.spacing.md,
  backgroundColor: "rgba(16, 185, 129, 0.1)",
  borderRadius: tokens.borderRadius.md,
  border: "1px solid rgba(16, 185, 129, 0.2)",
  fontWeight: tokens.fontWeight.medium,
});
