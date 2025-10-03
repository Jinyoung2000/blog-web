import { style } from "@vanilla-extract/css";
import { tokens } from "@/shared/styles";

export const container = style({
  display: "flex",
  height: "100vh",
  backgroundColor: tokens.color.background.primary,
});

export const form = style({
  display: "flex",
  width: "100%",
});

export const sidebar = style({
  width: "300px",
  backgroundColor: tokens.color.background.secondary,
  borderRight: `1px solid ${tokens.color.border.default}`,
  padding: tokens.spacing.xl,
  display: "flex",
  flexDirection: "column",
  gap: tokens.spacing.xl,
  overflowY: "auto",
});

export const sidebarHeader = style({
  fontSize: tokens.fontSize["2xl"],
  fontWeight: tokens.fontWeight.bold,
  color: tokens.color.text.primary,
  margin: 0,
});

export const editor = style({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  backgroundColor: tokens.color.background.primary,
  overflow: "hidden",
  padding: `${tokens.spacing.xl} ${tokens.spacing["2xl"]}`,
  gap: tokens.spacing.md,
});

export const editorWrapper = style({
  flex: 1,
  overflowY: "auto",
  marginTop: tokens.spacing.md,
});

export const error = style({
  color: tokens.color.error,
  fontSize: tokens.fontSize.sm,
  marginTop: tokens.spacing.xs,
  fontWeight: tokens.fontWeight.medium,
});
