import type { Post } from "@/shared/api/types";
import type { PostMetadata } from "../model";

const CHARACTERS_PER_MINUTE = 500;
const LOCALE = "ko-KR";

export function transformPostToMetadata(post: Post): PostMetadata {
  const readingTime = calculateReadingTime(post.content);
  const date = formatPostDate(post);

  return {
    slug: post.slug,
    title: post.title,
    description: post.description || "",
    date,
    tags: post.tags || [],
    category: post.category || "",
    readingTime,
  };
}

export function calculateReadingTime(content: string): number {
  return Math.ceil(content.length / CHARACTERS_PER_MINUTE);
}

export function formatPostDate(post: Post): string {
  const targetDate = post.publishedAt || post.createdAt;
  return new Date(targetDate).toLocaleDateString(LOCALE);
}

export function extractUniqueCategories(posts: PostMetadata[]): string[] {
  const categorySet = new Set(
    posts.map((post) => post.category).filter((cat) => cat !== "")
  );
  return Array.from(categorySet).sort();
}

export function getCategoryCounts(
  posts: PostMetadata[]
): Record<string, number> {
  return posts.reduce((acc, post) => {
    const category = post.category || "";
    if (category) {
      acc[category] = (acc[category] || 0) + 1;
    }
    return acc;
  }, {} as Record<string, number>);
}
