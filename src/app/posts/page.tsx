import type { Metadata } from "next";
import { getAllPostsMetadata } from "@/shared/lib";
import { PostList } from "@/features/post-list";
import * as styles from "./page.css";

export const metadata: Metadata = {
  title: "블로그 글 목록",
  description: "모든 블로그 글을 확인하세요",
};

export default function PostsPage() {
  const posts = getAllPostsMetadata();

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
