import { style } from "@vanilla-extract/css";
import { tokens } from "@/shared/styles";

export const input = style({
  fontFamily: "inherit",
  fontSize: tokens.fontSize.base,
  padding: `${tokens.spacing.sm} ${tokens.spacing.md}`,
  borderRadius: tokens.borderRadius.md,
  border: `1px solid ${tokens.color.border.default}`,
  transition: tokens.transition.base,
  width: "100%",
  backgroundColor: tokens.color.background.primary,
  color: tokens.color.text.primary,
  ":focus": {
    outline: "none",
    borderColor: tokens.color.border.focus,
    boxShadow: `0 0 0 3px ${tokens.color.primary}20`,
  },
  ":disabled": {
    backgroundColor: tokens.color.background.secondary,
    color: tokens.color.text.disabled,
    cursor: "not-allowed",
  },
  "::placeholder": {
    color: tokens.color.text.secondary,
  },
});

export const inputError = style({
  borderColor: tokens.color.error,
  ":focus": {
    borderColor: tokens.color.error,
    boxShadow: `0 0 0 3px ${tokens.color.error}20`,
  },
});

export const label = style({
  display: "block",
  fontSize: tokens.fontSize.sm,
  fontWeight: tokens.fontWeight.medium,
  marginBottom: tokens.spacing.xs,
  color: tokens.color.text.primary,
});

export const errorText = style({
  fontSize: tokens.fontSize.sm,
  color: tokens.color.error,
  marginTop: tokens.spacing.xs,
});

export const wrapper = style({
  display: "flex",
  flexDirection: "column",
});
