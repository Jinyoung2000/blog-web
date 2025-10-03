"use client";

import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import "@uiw/react-md-editor/markdown-editor.css";
import "@uiw/react-markdown-preview/markdown.css";
import {
  postFormSchema,
  type PostFormValues,
} from "@/features/post-write/schemas/postSchema";
import { PostFormSidebar, PostFormEditor } from "./components";
import * as styles from "./PostWriteLayout.css";

export function PostWriteLayout() {
  const methods = useForm<PostFormValues>({
    resolver: zodResolver(postFormSchema),
    mode: "onChange",
    defaultValues: {
      title: "",
      description: "",
      category: "",
      tags: [],
      content: "",
    },
  });

  const handleFormSubmit = async (data: PostFormValues) => {
    try {
      const post = {
        ...data,
        date: new Date().toISOString().split("T")[0],
      };

      await new Promise((resolve) => setTimeout(resolve, 1000));

      alert("글이 성공적으로 저장되었습니다!");
      methods.reset();
    } catch (error) {
      console.error("Failed to submit:", error);
      alert("글 저장에 실패했습니다. 다시 시도해주세요.");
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
