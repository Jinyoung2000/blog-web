import type { Metadata } from "next";
import { PostWriteLayout } from "@/widgets/post-write-layout";

export const metadata: Metadata = {
  title: "새 글 작성",
  description: "새로운 블로그 글을 작성합니다",
};

export default function PostWritePage() {
  return <PostWriteLayout />;
}
