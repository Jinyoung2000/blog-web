import { MultiSelect } from "@/shared/ui";
import * as styles from "./TagSelector.css";

interface TagSelectorProps {
  selectedTags: string[];
  availableTags: readonly string[];
  onChange: (tags: string[]) => void;
}

export function TagSelector({
  selectedTags,
  availableTags,
  onChange,
}: TagSelectorProps) {
  return (
    <div className={styles.field}>
      <label className={styles.label}>태그</label>
      <MultiSelect
        value={selectedTags}
        onChange={onChange}
        options={availableTags}
        placeholder="태그 추가"
        allowCustom
        customPlaceholder="새 태그 입력..."
      />
    </div>
  );
}
