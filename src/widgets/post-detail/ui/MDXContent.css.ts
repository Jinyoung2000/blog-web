import { style, globalStyle } from "@vanilla-extract/css";
import { tokens } from "@/shared/styles";

export const mdx = style({
  maxWidth: "800px",
  margin: "0 auto",
  padding: `${tokens.spacing.xl} ${tokens.spacing.md}`,
  lineHeight: 1.8,
  color: tokens.color.text.primary,
});

globalStyle(`${mdx} h1`, {
  fontSize: tokens.fontSize["4xl"],
  fontWeight: tokens.fontWeight.bold,
  margin: `${tokens.spacing.xl} 0 ${tokens.spacing.md}`,
  lineHeight: 1.2,
  color: tokens.color.text.primary,
});

globalStyle(`${mdx} h2`, {
  fontSize: tokens.fontSize["3xl"],
  fontWeight: tokens.fontWeight.semibold,
  margin: `${tokens.spacing.xl} 0 ${tokens.spacing.md}`,
  paddingBottom: tokens.spacing.sm,
  borderBottom: `2px solid ${tokens.color.border.default}`,
  color: tokens.color.text.primary,
});

globalStyle(`${mdx} h3`, {
  fontSize: tokens.fontSize["2xl"],
  fontWeight: tokens.fontWeight.semibold,
  margin: `${tokens.spacing.lg} 0 ${tokens.spacing.md}`,
  color: tokens.color.text.primary,
});

globalStyle(`${mdx} h4`, {
  fontSize: tokens.fontSize.xl,
  fontWeight: tokens.fontWeight.semibold,
  margin: `${tokens.spacing.lg} 0 ${tokens.spacing.sm}`,
  color: tokens.color.text.primary,
});

globalStyle(`${mdx} p`, {
  margin: `${tokens.spacing.md} 0`,
  fontSize: tokens.fontSize.base,
});

globalStyle(`${mdx} a`, {
  color: tokens.color.primary,
  textDecoration: "underline",
  transition: tokens.transition.base,
});

globalStyle(`${mdx} a:hover`, {
  color: tokens.color.primaryHover,
});

globalStyle(`${mdx} ul, ${mdx} ol`, {
  margin: `${tokens.spacing.md} 0`,
  paddingLeft: tokens.spacing.xl,
});

globalStyle(`${mdx} li`, {
  margin: `${tokens.spacing.sm} 0`,
});

globalStyle(`${mdx} blockquote`, {
  margin: `${tokens.spacing.lg} 0`,
  padding: `${tokens.spacing.md} ${tokens.spacing.lg}`,
  borderLeft: `4px solid ${tokens.color.primary}`,
  backgroundColor: tokens.color.background.secondary,
  fontStyle: "italic",
  color: tokens.color.text.secondary,
});

globalStyle(`${mdx} code`, {
  backgroundColor: tokens.color.background.secondary,
  padding: `${tokens.spacing.xs} ${tokens.spacing.sm}`,
  borderRadius: tokens.borderRadius.sm,
  fontSize: "0.9em",
  fontFamily: '"Consolas", "Monaco", "Courier New", monospace',
  color: tokens.color.error,
});

globalStyle(`${mdx} pre`, {
  backgroundColor: "#1e293b",
  color: "#e2e8f0",
  padding: tokens.spacing.lg,
  borderRadius: tokens.borderRadius.md,
  overflow: "auto",
  margin: `${tokens.spacing.lg} 0`,
  lineHeight: 1.6,
});

globalStyle(`${mdx} pre code`, {
  backgroundColor: "transparent",
  padding: 0,
  color: "inherit",
  fontSize: tokens.fontSize.sm,
});

globalStyle(`${mdx} img`, {
  maxWidth: "100%",
  height: "auto",
  borderRadius: tokens.borderRadius.md,
  margin: `${tokens.spacing.lg} 0`,
});

globalStyle(`${mdx} hr`, {
  margin: `${tokens.spacing.xl} 0`,
  border: "none",
  borderTop: `1px solid ${tokens.color.border.default}`,
});

globalStyle(`${mdx} table`, {
  width: "100%",
  borderCollapse: "collapse",
  margin: `${tokens.spacing.lg} 0`,
});

globalStyle(`${mdx} th, ${mdx} td`, {
  padding: tokens.spacing.md,
  border: `1px solid ${tokens.color.border.default}`,
  textAlign: "left",
});

globalStyle(`${mdx} th`, {
  backgroundColor: tokens.color.background.secondary,
  fontWeight: tokens.fontWeight.semibold,
});

globalStyle(`${mdx} strong`, {
  fontWeight: tokens.fontWeight.semibold,
  color: tokens.color.text.primary,
});

globalStyle(`${mdx} em`, {
  fontStyle: "italic",
});
