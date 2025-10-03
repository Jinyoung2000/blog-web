import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllPostSlugs, getPostBySlug } from "@/shared/lib";
import { MDXContent } from "@/widgets/post-detail";
import * as styles from "./page.css";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  return {
    title: post.title,
    description: post.description,
  };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;

  const allSlugs = getAllPostSlugs();
  if (!allSlugs.includes(slug)) {
    notFound();
  }

  const post = getPostBySlug(slug);

  return (
    <article className={styles.article}>
      <header className={styles.header}>
        <h1 className={styles.title}>{post.title}</h1>
        <div className={styles.meta}>
          <time dateTime={post.date}>{post.date}</time>
          <span> · </span>
          <span>{post.readingTime}분 읽기</span>
        </div>
        <div className={styles.tags}>
          <span className={styles.category}>{post.category}</span>
          {post.tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              #{tag}
            </span>
          ))}
        </div>
      </header>
      <MDXContent content={post.content} />
    </article>
  );
}
