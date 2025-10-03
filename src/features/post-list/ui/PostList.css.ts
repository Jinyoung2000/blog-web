import { style } from "@vanilla-extract/css";

export const list = style({
  display: "flex",
  flexDirection: "column",
  gap: "1.5rem",
});

export const empty = style({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "4rem 0",
  color: "#9ca3af",
  fontSize: "1.125rem",
});
