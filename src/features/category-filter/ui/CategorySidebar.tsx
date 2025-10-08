import Link from "next/link";
import * as styles from "./CategorySidebar.css";

const ALL_CATEGORIES = "전체";

interface CategorySidebarProps {
  categories: string[];
  categoryCounts: Record<string, number>;
  selectedCategory?: string;
  totalCount: number;
}

export function CategorySidebar({
  categories,
  categoryCounts,
  selectedCategory,
  totalCount,
}: CategorySidebarProps) {
  return (
    <aside className={styles.sidebar}>
      <SidebarHeader />
      <CategoryList
        categories={categories}
        categoryCounts={categoryCounts}
        selectedCategory={selectedCategory}
        totalCount={totalCount}
      />
    </aside>
  );
}

function SidebarHeader() {
  return <h2 className={styles.sidebarTitle}>Categories</h2>;
}

interface CategoryListProps {
  categories: string[];
  categoryCounts: Record<string, number>;
  selectedCategory?: string;
  totalCount: number;
}

function CategoryList({
  categories,
  categoryCounts,
  selectedCategory,
  totalCount,
}: CategoryListProps) {
  return (
    <ul className={styles.categoryList}>
      <AllCategoryItem
        isSelected={!selectedCategory}
        totalCount={totalCount}
      />
      {categories.map((category) => (
        <CategoryItem
          key={category}
          category={category}
          count={categoryCounts[category] || 0}
          isSelected={selectedCategory === category}
        />
      ))}
    </ul>
  );
}

interface AllCategoryItemProps {
  isSelected: boolean;
  totalCount: number;
}

function AllCategoryItem({ isSelected, totalCount }: AllCategoryItemProps) {
  return (
    <li>
      <Link
        href="/posts"
        className={isSelected ? styles.categoryItemActive : styles.categoryItem}
      >
        <span className={styles.categoryName}>{ALL_CATEGORIES}</span>
        <span className={styles.categoryCount}>{totalCount}</span>
      </Link>
    </li>
  );
}

interface CategoryItemProps {
  category: string;
  count: number;
  isSelected: boolean;
}

function CategoryItem({ category, count, isSelected }: CategoryItemProps) {
  return (
    <li>
      <Link
        href={`/posts?category=${encodeURIComponent(category)}`}
        className={isSelected ? styles.categoryItemActive : styles.categoryItem}
      >
        <span className={styles.categoryName}>{category}</span>
        <span className={styles.categoryCount}>{count}</span>
      </Link>
    </li>
  );
}
