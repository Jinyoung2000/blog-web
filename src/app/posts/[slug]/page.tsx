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

  const post = await getPostOrNotFound(slug);
  const publishedDate = formatPublishedDate(post);

  return (
    <article className={styles.article}>
      <PostHeader
        title={post.title}
        publishedDate={publishedDate}
        dateTime={post.publishedAt || post.createdAt}
        viewCount={post.viewCount}
      />
      <MDXContent content={post.content} />
    </article>
  );
}

async function getPostOrNotFound(slug: string) {
  try {
    return await postsApi.getBySlug(slug);
  } catch {
    notFound();
  }
}

function formatPublishedDate(post: { publishedAt?: string; createdAt: string }) {
  const targetDate = post.publishedAt || post.createdAt;
  return new Date(targetDate).toLocaleDateString("ko-KR");
}

interface PostHeaderProps {
  title: string;
  publishedDate: string;
  dateTime: string;
  viewCount: number;
}

function PostHeader({ title, publishedDate, dateTime, viewCount }: PostHeaderProps) {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>{title}</h1>
      <PostMeta publishedDate={publishedDate} dateTime={dateTime} viewCount={viewCount} />
    </header>
  );
}

interface PostMetaProps {
  publishedDate: string;
  dateTime: string;
  viewCount: number;
}

function PostMeta({ publishedDate, dateTime, viewCount }: PostMetaProps) {
  return (
    <div className={styles.meta}>
      <time dateTime={dateTime}>{publishedDate}</time>
      <span> · </span>
      <span>조회수 {viewCount}</span>
    </div>
  );
}
