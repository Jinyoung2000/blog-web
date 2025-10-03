export const CATEGORIES = ["개발", "일상", "기술", "리뷰", "튜토리얼"] as const;

export const COMMON_TAGS = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "CSS",
  "HTML",
] as const;

export type Category = (typeof CATEGORIES)[number];
export type CommonTag = (typeof COMMON_TAGS)[number];
