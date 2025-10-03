import { style } from "@vanilla-extract/css";

export const article = style({
  maxWidth: "800px",
  margin: "0 auto",
  padding: "2rem 1rem",
});

export const header = style({
  marginBottom: "3rem",
  paddingBottom: "2rem",
  borderBottom: "1px solid #e5e7eb",
  textAlign: "center",
});

export const title = style({
  fontSize: "2.5rem",
  fontWeight: 700,
  marginBottom: "1rem",
  lineHeight: 1.2,
  color: "#111827",
});

export const meta = style({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "0.5rem",
  fontSize: "0.875rem",
  color: "#6b7280",
  marginBottom: "1rem",
});

export const tags = style({
  display: "flex",
  justifyContent: "center",
  gap: "0.5rem",
  flexWrap: "wrap",
  alignItems: "center",
});

export const category = style({
  fontSize: "0.875rem",
  fontWeight: 600,
  color: "#3b82f6",
  padding: "0.25rem 0.75rem",
  backgroundColor: "#eff6ff",
  borderRadius: "1rem",
});

export const tag = style({
  fontSize: "0.875rem",
  color: "#6b7280",
  padding: "0.25rem 0.75rem",
  backgroundColor: "#f3f4f6",
  borderRadius: "1rem",
});
