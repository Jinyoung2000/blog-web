import { useFormContext, Controller } from "react-hook-form";
import { CategorySelector } from "@/features/post-write/components";
import { CATEGORIES } from "@/features/post-write/constants";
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
      <SidebarHeader />
      <CategoryField control={control} error={errors.category?.message} />
      <SubmitButton isSubmitting={isSubmitting} isValid={isValid} />
    </aside>
  );
}

function SidebarHeader() {
  return <h2 className={styles.sidebarHeader}>글 정보</h2>;
}

interface CategoryFieldProps {
  control: ReturnType<typeof useFormContext<PostFormValues>>["control"];
  error?: string;
}

function CategoryField({ control, error }: CategoryFieldProps) {
  return (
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
          {error && <p className={styles.error}>{error}</p>}
        </div>
      )}
    />
  );
}

interface SubmitButtonProps {
  isSubmitting: boolean;
  isValid: boolean;
}

function SubmitButton({ isSubmitting, isValid }: SubmitButtonProps) {
  return (
    <Button
      type="submit"
      variant="primary"
      size="lg"
      disabled={isSubmitting || !isValid}
    >
      {isSubmitting ? "저장 중..." : "게시하기"}
    </Button>
  );
}
