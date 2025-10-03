import { useFormContext, Controller } from "react-hook-form";
import { CategorySelector, TagSelector } from "@/features/post-write/components";
import { CATEGORIES, COMMON_TAGS } from "@/features/post-write/constants";
import { PostFormValues } from "@/features/post-write/schemas/postSchema";
import { Button } from "@/shared/ui";
import * as styles from "../PostWriteLayout.css";

export function PostFormSidebar() {
  const {
    control,
    formState: { errors, isSubmitting, isValid },
  } = useFormContext<PostFormValues>();
  return (
    <aside className={styles.sidebar}>
      <h2 className={styles.sidebarHeader}>글 정보</h2>

      <Controller
        name="category"
        control={control}
        render={({ field }) => (
          <div>
            <CategorySelector
              categories={CATEGORIES}
              value={field.value}
              onChange={field.onChange}
            />
            {errors.category && (
              <p className={styles.error}>{errors.category.message}</p>
            )}
          </div>
        )}
      />

      <Controller
        name="tags"
        control={control}
        render={({ field }) => (
          <div>
            <TagSelector
              selectedTags={field.value}
              availableTags={COMMON_TAGS}
              onChange={field.onChange}
            />
            {errors.tags && (
              <p className={styles.error}>{errors.tags.message}</p>
            )}
          </div>
        )}
      />

      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={isSubmitting || !isValid}
      >
        {isSubmitting ? "저장 중..." : "게시하기"}
      </Button>
    </aside>
  );
}
