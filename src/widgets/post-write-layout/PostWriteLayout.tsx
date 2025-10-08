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

const DEFAULT_FORM_VALUES: PostFormValues = {
  title: "",
  slug: "",
  description: "",
  category: "",
  content: "",
};

export function PostWriteLayout() {
  const router = useRouter();
  const methods = useForm<PostFormValues>({
    resolver: zodResolver(postFormSchema),
    mode: "onChange",
    defaultValues: DEFAULT_FORM_VALUES,
  });

  const handleFormSubmit = async (data: PostFormValues) => {
    try {
      await createPost(data);
      navigateToPostsList();
    } catch (error) {
      handleSubmitError(error);
    }
  };

  const createPost = async (data: PostFormValues) => {
    await postsApi.create({
      title: data.title,
      slug: data.slug,
      description: data.description,
      content: data.content,
      category: data.category,
      isPublished: true,
    });
  };

  const navigateToPostsList = () => {
    // TODO: Toast로 교체 필요
    alert("글이 성공적으로 저장되었습니다!");
    router.push("/posts");
  };

  const handleSubmitError = (error: unknown) => {
    console.error("Failed to submit:", error);
    // TODO: Toast로 교체 필요
    alert("글 저장에 실패했습니다. 로그인 상태를 확인해주세요.");
  };

  return (
    <FormProvider {...methods}>
      <PostWriteForm onSubmit={methods.handleSubmit(handleFormSubmit)} />
    </FormProvider>
  );
}

interface PostWriteFormProps {
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
}

function PostWriteForm({ onSubmit }: PostWriteFormProps) {
  return (
    <div className={styles.container}>
      <form onSubmit={onSubmit} className={styles.form}>
        <PostFormSidebar />
        <PostFormEditor />
      </form>
    </div>
  );
}
