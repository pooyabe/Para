import { getSetting } from "./getSetting";
import { setSetting } from "./setSetting";

export type CategorySortOrder = "name" | "most_used";

export const CATEGORY_SORT_SETTING_KEY = "category_sort_order";
export const DEFAULT_CATEGORY_SORT_ORDER: CategorySortOrder = "name";
export const CATEGORY_SORT_OPTIONS: CategorySortOrder[] = ["name", "most_used"];

export const isCategorySortOrder = (
  value: string | null,
): value is CategorySortOrder => value === "name" || value === "most_used";

/** ترتیب ذخیره‌شده نمایش دسته‌بندی‌ها در انتخاب‌گرها را می‌خواند. */
export async function getCategorySortOrder(): Promise<CategorySortOrder> {
  const saved = await getSetting(CATEGORY_SORT_SETTING_KEY);
  return isCategorySortOrder(saved) ? saved : DEFAULT_CATEGORY_SORT_ORDER;
}

/** ترتیب انتخاب‌شده نمایش دسته‌بندی‌ها را ذخیره می‌کند. */
export async function setCategorySortOrder(
  order: CategorySortOrder,
): Promise<boolean> {
  return setSetting(CATEGORY_SORT_SETTING_KEY, order);
}

/** ردیف‌های دسته‌بندی را بر اساس ترتیب انتخابی مرتب می‌کند. */
export function sortCategoryRows<
  T extends { title: string; usageCount?: number },
>(rows: T[], sortOrder: CategorySortOrder): T[] {
  return [...rows].sort((a, b) => {
    if (sortOrder === "most_used") {
      const countDiff = (b.usageCount ?? 0) - (a.usageCount ?? 0);
      if (countDiff !== 0) return countDiff;
    }

    return a.title.localeCompare(b.title, "fa");
  });
}
