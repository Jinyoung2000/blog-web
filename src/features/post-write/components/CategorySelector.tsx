import { Dropdown } from "@/shared/ui";
import * as styles from "./CategorySelector.css";

interface CategorySelectorProps {
  categories: readonly string[];
  value: string;
  onChange: (category: string) => void;
}

export function CategorySelector({
  categories,
  value,
  onChange,
}: CategorySelectorProps) {
  return (
    <div className={styles.field}>
      <label className={styles.label}>카테고리</label>
      <Dropdown
        value={value}
        onChange={onChange}
        options={categories}
        placeholder="카테고리 선택"
      />
    </div>
  );
}
