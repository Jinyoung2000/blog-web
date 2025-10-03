import Link from "next/link";
import type { PostMetadata } from "@/entities/post/model";
import * as styles from "./PostCard.css";

interface PostCardProps {
  post: PostMetadata;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <Link href={`/posts/${post.slug}`} className={styles.card}>
      <article>
        <h2 className={styles.cardTitle}>{post.title}</h2>
        <p className={styles.cardDescription}>{post.description}</p>
        <div className={styles.meta}>
          <time dateTime={post.date}>{post.date}</time>
          <span> · </span>
          <span>{post.readingTime}분</span>
          <span> · </span>
          <span>{post.category}</span>
        </div>
        <div className={styles.tags}>
          {post.tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              #{tag}
            </span>
          ))}
        </div>
      </article>
    </Link>
  );
}
