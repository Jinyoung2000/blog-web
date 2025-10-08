"use client";

import dynamic from "next/dynamic";
import { useFormContext, Controller } from "react-hook-form";
import { PostFormValues } from "@/features/post-write/schemas/postSchema";
import { Input } from "@/shared/ui";
import * as styles from "../PostWriteLayout.css";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), { ssr: false });

export function PostFormEditor() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<PostFormValues>();
  return (
    <main className={styles.editor}>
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

      <div className={styles.editorWrapper} data-color-mode="light">
        <Controller
          name="content"
          control={control}
          render={({ field }) => (
            <MDEditor
              value={field.value}
              onChange={(val) => field.onChange(val || "")}
              preview="live"
              height={600}
              visibleDragbar={false}
              hideToolbar={false}
              enableScroll={true}
              style={{
                border: "none",
                backgroundColor: "transparent",
              }}
            />
          )}
        />
        {errors.content && (
          <p className={styles.error}>{errors.content.message}</p>
        )}
      </div>
    </main>
  );
}
