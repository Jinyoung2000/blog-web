import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { postsApi } from "@/shared/api";
import { MDXContent } from "@/widgets/post-detail";
import * as styles from "./page.css";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const post = await postsApi.getBySlug(slug);
    return {
      title: post.title,
      description: post.description,
    };
  } catch {
    return {
      title: "글을 찾을 수 없습니다",
    };
  }
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;

  let post;
  try {
    post = await postsApi.getBySlug(slug);
  } catch {
    notFound();
  }

  const publishedDate = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString("ko-KR")
    : new Date(post.createdAt).toLocaleDateString("ko-KR");

  return (
    <article className={styles.article}>
      <header className={styles.header}>
        <h1 className={styles.title}>{post.title}</h1>
        <div className={styles.meta}>
          <time dateTime={post.publishedAt || post.createdAt}>
            {publishedDate}
          </time>
          <span> · </span>
          <span>조회수 {post.viewCount}</span>
        </div>
        {post.tags && post.tags.length > 0 && (
          <div className={styles.tags}>
            {post.tags.map((tag) => (
              <span key={tag} className={styles.tag}>
                #{tag}
              </span>
            ))}
          </div>
        )}
      </header>
      <MDXContent content={post.content} />
    </article>
  );
}
