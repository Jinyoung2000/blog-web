import { style } from "@vanilla-extract/css";
import { tokens } from "@/shared/styles";

export const container = style({
  position: "relative",
  width: "100%",
});

export const selectedTags = style({
  display: "flex",
  flexWrap: "wrap",
  gap: tokens.spacing.sm,
  marginBottom: tokens.spacing.sm,
  minHeight: "2rem",
});

export const tag = style({
  display: "inline-flex",
  alignItems: "center",
  gap: tokens.spacing.sm,
  padding: `${tokens.spacing.xs} ${tokens.spacing.md}`,
  backgroundColor: "#eff6ff",
  color: tokens.color.primary,
  borderRadius: tokens.borderRadius.full,
  fontSize: tokens.fontSize.sm,
  fontWeight: tokens.fontWeight.medium,
});

export const removeButton = style({
  background: "none",
  border: "none",
  color: tokens.color.primary,
  fontSize: tokens.fontSize.xl,
  cursor: "pointer",
  padding: 0,
  lineHeight: 1,
  marginLeft: tokens.spacing.xs,
  ":hover": {
    color: tokens.color.primaryHover,
  },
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

export const customInput = style({
  padding: tokens.spacing.md,
  display: "flex",
  gap: tokens.spacing.sm,
  borderBottom: `1px solid ${tokens.color.border.default}`,
});

export const inputField = style({
  flex: 1,
  padding: tokens.spacing.sm,
  border: `1px solid ${tokens.color.border.default}`,
  borderRadius: tokens.borderRadius.sm,
  fontSize: tokens.fontSize.sm,
});

export const addButton = style({
  padding: `${tokens.spacing.sm} ${tokens.spacing.md}`,
  backgroundColor: tokens.color.primary,
  color: tokens.color.background.primary,
  border: "none",
  borderRadius: tokens.borderRadius.sm,
  cursor: "pointer",
  fontSize: tokens.fontSize.sm,
  fontWeight: tokens.fontWeight.semibold,
  ":hover": {
    backgroundColor: tokens.color.primaryHover,
  },
});

export const divider = style({
  padding: `${tokens.spacing.sm} ${tokens.spacing.md}`,
  fontSize: tokens.fontSize.xs,
  fontWeight: tokens.fontWeight.semibold,
  color: tokens.color.text.secondary,
  backgroundColor: tokens.color.background.secondary,
  borderBottom: `1px solid ${tokens.color.border.default}`,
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
