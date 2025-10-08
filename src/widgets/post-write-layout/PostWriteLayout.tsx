"use client";

import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import "@uiw/react-md-editor/markdown-editor.css";
import "@uiw/react-markdown-preview/markdown.css";
import {
  postFormSchema,
  type PostFormValues,
} from "@/features/post-write/schemas/postSchema";
import { postsApi } from "@/shared/api";
import { PostFormSidebar, PostFormEditor } from "./components";
import * as styles from "./PostWriteLayout.css";

export function PostWriteLayout() {
  const router = useRouter();
  const methods = useForm<PostFormValues>({
    resolver: zodResolver(postFormSchema),
    mode: "onChange",
    defaultValues: {
      title: "",
      slug: "",
      description: "",
      category: "",
      tags: [],
      content: "",
    },
  });

  const handleFormSubmit = async (data: PostFormValues) => {
    try {
      await postsApi.create({
        title: data.title,
        slug: data.slug,
        description: data.description,
        content: data.content,
        tags: data.tags,
        isPublished: true,
      });

      alert("글이 성공적으로 저장되었습니다!");
      router.push("/posts");
    } catch (error) {
      console.error("Failed to submit:", error);
      alert("글 저장에 실패했습니다. 로그인 상태를 확인해주세요.");
    }
  };

  return (
    <FormProvider {...methods}>
      <div className={styles.container}>
        <form
          onSubmit={methods.handleSubmit(handleFormSubmit)}
          className={styles.form}
        >
          <PostFormSidebar />
          <PostFormEditor />
        </form>
      </div>
    </FormProvider>
  );
}
