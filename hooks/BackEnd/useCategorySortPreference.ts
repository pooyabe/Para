import { bumpDataRevision } from "@/hooks/BackEnd/useDataRevision";
import {
  CATEGORY_SORT_OPTIONS,
  DEFAULT_CATEGORY_SORT_ORDER,
  getCategorySortOrder,
  setCategorySortOrder,
  type CategorySortOrder,
} from "@/hooks/DB/actions/categorySort";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner-native";

export { CATEGORY_SORT_OPTIONS };

/**
 * خواندن و تغییر ترتیب نمایش دسته‌بندی‌ها در انتخاب‌گرهای برنامه.
 */
export function useCategorySortPreference() {
  const [sortOrder, setSortOrder] = useState<CategorySortOrder>(
    DEFAULT_CATEGORY_SORT_ORDER,
  );

  useEffect(() => {
    let isMounted = true;

    getCategorySortOrder().then((savedOrder) => {
      if (isMounted) {
        setSortOrder(savedOrder);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const selectSortOrder = useCallback(
    async (nextOrder: CategorySortOrder) => {
      if (nextOrder === sortOrder) return;

      setSortOrder(nextOrder);
      const saved = await setCategorySortOrder(nextOrder);

      if (!saved) {
        toast.error("ذخیره ترتیب نمایش انجام نشد.");
        setSortOrder(await getCategorySortOrder());
        return;
      }

      bumpDataRevision();
    },
    [sortOrder],
  );

  return { sortOrder, selectSortOrder };
}
