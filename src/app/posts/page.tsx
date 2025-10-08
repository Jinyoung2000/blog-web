import type { Metadata } from "next";
import Link from "next/link";
import { postsApi } from "@/shared/api";
import { PostList } from "@/features/post-list";
import type { PostMetadata } from "@/entities/post/model";
import type { Post } from "@/shared/api/types";
import * as styles from "./page.css";

export const metadata: Metadata = {
  title: "블로그 글 목록",
  description: "모든 블로그 글을 확인하세요",
};

const CHARACTERS_PER_MINUTE = 500;
const LOCALE = "ko-KR";
const ALL_CATEGORIES = "전체";

interface PostsPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function PostsPage({ searchParams }: PostsPageProps) {
  const params = await searchParams;
  const selectedCategory = params.category;

  const apiPosts = await postsApi.getAll();
  const allPosts = apiPosts.map(transformPostToMetadata);

  const filteredPosts = selectedCategory
    ? allPosts.filter((post) => post.category === selectedCategory)
    : allPosts;

  const categories = extractUniqueCategories(allPosts);
  const categoryCounts = getCategoryCounts(allPosts);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.headerTitle}>블로그</h1>
        <p className={styles.headerDescription}>
          개발과 일상에 대한 이야기를 공유합니다
        </p>
      </header>

      <div className={styles.content}>
        <CategorySidebar
          categories={categories}
          categoryCounts={categoryCounts}
          selectedCategory={selectedCategory}
          totalCount={allPosts.length}
        />
        <div className={styles.main}>
          <PostList posts={filteredPosts} />
        </div>
      </div>
    </div>
  );
}

function extractUniqueCategories(posts: PostMetadata[]): string[] {
  const categorySet = new Set(
    posts.map((post) => post.category).filter((cat) => cat !== "")
  );
  return Array.from(categorySet).sort();
}

function getCategoryCounts(posts: PostMetadata[]): Record<string, number> {
  return posts.reduce((acc, post) => {
    const category = post.category || "";
    if (category) {
      acc[category] = (acc[category] || 0) + 1;
    }
    return acc;
  }, {} as Record<string, number>);
}

interface CategorySidebarProps {
  categories: string[];
  categoryCounts: Record<string, number>;
  selectedCategory?: string;
  totalCount: number;
}

function CategorySidebar({
  categories,
  categoryCounts,
  selectedCategory,
  totalCount,
}: CategorySidebarProps) {
  return (
    <aside className={styles.sidebar}>
      <h2 className={styles.sidebarTitle}>Categories</h2>
      <ul className={styles.categoryList}>
        <li>
          <Link
            href="/posts"
            className={
              !selectedCategory
                ? styles.categoryItemActive
                : styles.categoryItem
            }
          >
            <span className={styles.categoryName}>{ALL_CATEGORIES}</span>
            <span className={styles.categoryCount}>{totalCount}</span>
          </Link>
        </li>
        {categories.map((category) => (
          <li key={category}>
            <Link
              href={`/posts?category=${encodeURIComponent(category)}`}
              className={
                selectedCategory === category
                  ? styles.categoryItemActive
                  : styles.categoryItem
              }
            >
              <span className={styles.categoryName}>{category}</span>
              <span className={styles.categoryCount}>
                {categoryCounts[category] || 0}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}

function transformPostToMetadata(post: Post): PostMetadata {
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

function calculateReadingTime(content: string): number {
  return Math.ceil(content.length / CHARACTERS_PER_MINUTE);
}

function formatPostDate(post: Post): string {
  const targetDate = post.publishedAt || post.createdAt;
  return new Date(targetDate).toLocaleDateString(LOCALE);
}
