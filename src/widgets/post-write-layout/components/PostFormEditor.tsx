"use client";

import dynamic from "next/dynamic";
import { useFormContext, Controller } from "react-hook-form";
import { PostFormValues } from "@/features/post-write/schemas/postSchema";
import { Input } from "@/shared/ui";
import * as styles from "../PostWriteLayout.css";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), { ssr: false });

const EDITOR_HEIGHT = 600;
const EDITOR_STYLES = {
  border: "none",
  backgroundColor: "transparent",
} as const;

export function PostFormEditor() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<PostFormValues>();

  return (
    <main className={styles.editor}>
      <PostMetaFields register={register} errors={errors} />
      <MarkdownEditor control={control} error={errors.content?.message} />
    </main>
  );
}

interface PostMetaFieldsProps {
  register: ReturnType<typeof useFormContext<PostFormValues>>["register"];
  errors: ReturnType<typeof useFormContext<PostFormValues>>["formState"]["errors"];
}

function PostMetaFields({ register, errors }: PostMetaFieldsProps) {
  return (
    <>
      <Input
        {...register("title")}
        type="text"
        placeholder="제목을 입력하세요"
        error={errors.title?.message}
      />
      <Input
        {...register("slug")}
        type="text"
        placeholder="URL 슬러그 (예: my-first-post)"
        error={errors.slug?.message}
      />
      <Input
        {...register("description")}
        type="text"
        placeholder="글 요약 (한 줄 소개)"
        error={errors.description?.message}
      />
    </>
  );
}

interface MarkdownEditorProps {
  control: ReturnType<typeof useFormContext<PostFormValues>>["control"];
  error?: string;
}

function MarkdownEditor({ control, error }: MarkdownEditorProps) {
  return (
    <div className={styles.editorWrapper} data-color-mode="light">
      <Controller
        name="content"
        control={control}
        render={({ field }) => (
          <MDEditor
            value={field.value}
            onChange={(val) => field.onChange(val || "")}
            preview="live"
            height={EDITOR_HEIGHT}
            visibleDragbar={false}
            hideToolbar={false}
            enableScroll={true}
            style={EDITOR_STYLES}
          />
        )}
      />
      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
}
