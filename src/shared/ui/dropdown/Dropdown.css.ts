import { style } from "@vanilla-extract/css";
import { tokens } from "@/shared/styles";

export const container = style({
  position: "relative",
  width: "100%",
});

export const trigger = style({
  width: "100%",
  padding: `${tokens.spacing.md} ${tokens.spacing.lg}`,
  backgroundColor: tokens.color.background.primary,
  border: `1px solid ${tokens.color.border.default}`,
  borderRadius: tokens.borderRadius.md,
  textAlign: "left",
  cursor: "pointer",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  fontSize: tokens.fontSize.sm,
  transition: tokens.transition.base,
  ":hover": {
    borderColor: tokens.color.border.hover,
  },
});

export const arrow = style({
  fontSize: tokens.fontSize.xs,
  color: tokens.color.text.secondary,
  transition: tokens.transition.fast,
});

export const arrowOpen = style({
  transform: "rotate(180deg)",
});

export const dropdown = style({
  position: "absolute",
  top: "calc(100% + 0.25rem)",
  left: 0,
  right: 0,
  backgroundColor: tokens.color.background.primary,
  border: `1px solid ${tokens.color.border.default}`,
  borderRadius: tokens.borderRadius.md,
  boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
  zIndex: 10,
  maxHeight: "300px",
  overflowY: "auto",
});

export const item = style({
  padding: `${tokens.spacing.md} ${tokens.spacing.lg}`,
  cursor: "pointer",
  fontSize: tokens.fontSize.sm,
  transition: tokens.transition.base,
  ":hover": {
    backgroundColor: tokens.color.background.hover,
  },
});

export const itemSelected = style({
  backgroundColor: tokens.color.background.hover,
  color: tokens.color.primary,
  fontWeight: tokens.fontWeight.medium,
});
