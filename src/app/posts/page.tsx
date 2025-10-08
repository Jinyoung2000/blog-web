import type { Metadata } from "next";
import { postsApi } from "@/shared/api";
import { PostList } from "@/features/post-list";
import { CategorySidebar } from "@/features/category-filter";
import {
  transformPostToMetadata,
  extractUniqueCategories,
  getCategoryCounts,
} from "@/entities/post";
import * as styles from "./page.css";

export const metadata: Metadata = {
  title: "블로그 글 목록",
  description: "모든 블로그 글을 확인하세요",
};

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
      <PageHeader />
      <div className={styles.content}>
        <CategorySidebar
          categories={categories}
          categoryCounts={categoryCounts}
          selectedCategory={selectedCategory}
          totalCount={allPosts.length}
        />
        <main className={styles.main}>
          <PostList posts={filteredPosts} />
        </main>
      </div>
    </div>
  );
}

function PageHeader() {
  return (
    <header className={styles.header}>
      <h1 className={styles.headerTitle}>블로그</h1>
      <p className={styles.headerDescription}>
        개발과 일상에 대한 이야기를 공유합니다
      </p>
    </header>
  );
}
