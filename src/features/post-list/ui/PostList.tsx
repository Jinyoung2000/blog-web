import { PostCard } from "@/entities/post";
import type { PostMetadata } from "@/entities/post/model";
import * as styles from "./PostList.css";

interface PostListProps {
  posts: PostMetadata[];
}

export function PostList({ posts }: PostListProps) {
  if (posts.length === 0) {
    return (
      <div className={styles.empty}>
        <p>아직 작성된 글이 없습니다.</p>
      </div>
    );
  }

  return (
    <div className={styles.list}>
      {posts.map((post) => (
        <PostCard key={post.slug} post={post} />
      ))}
    </div>
  );
}
