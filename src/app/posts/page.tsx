import type { Metadata } from "next";
import { postsApi } from "@/shared/api";
import { PostList } from "@/features/post-list";
import type { PostMetadata } from "@/entities/post/model";
import * as styles from "./page.css";

export const metadata: Metadata = {
  title: "블로그 글 목록",
  description: "모든 블로그 글을 확인하세요",
};

export default async function PostsPage() {
  const apiPosts = await postsApi.getAll();

  const posts: PostMetadata[] = apiPosts.map((post) => {
    const readingTime = Math.ceil(post.content.length / 500);
    const date = post.publishedAt
      ? new Date(post.publishedAt).toLocaleDateString("ko-KR")
      : new Date(post.createdAt).toLocaleDateString("ko-KR");

    return {
      slug: post.slug,
      title: post.title,
      description: post.description || "",
      date,
      tags: post.tags || [],
      category: "분",
      readingTime,
    };
  });

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.headerTitle}>블로그</h1>
        <p className={styles.headerDescription}>
          개발과 일상에 대한 이야기를 공유합니다
        </p>
      </header>
      <PostList posts={posts} />
    </div>
  );
}
