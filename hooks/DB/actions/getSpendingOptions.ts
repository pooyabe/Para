import { getDbConnection } from "../helpers";
import { getCategorySortOrder, sortCategoryRows } from "./categorySort";
import { excludeLoanReasons } from "./loanQueries";

type OptionItem = {
  label: string;
  value: string;
};

type SpendingOptionsConfig = {
  /**
   * دلیل‌های خودکار وام‌ها در فهرست دلیل فرم هزینه جدید نمایش داده نمی‌شوند.
   * پیش‌فرض (مثلاً در ویرایش تراکنش) همه موارد است.
   */
  hideLoanReasons?: boolean;
};

export async function getSpendingOptions({
  hideLoanReasons = false,
}: SpendingOptionsConfig = {}): Promise<OptionItem[]> {
  const db = await getDbConnection();

  const [rows, sortOrder] = await Promise.all([
    db.getAllAsync<{ id: number; title: string; usageCount: number }>(
      `SELECT si.id, si.title, COUNT(s.id) AS usageCount
       FROM spending_items si
       LEFT JOIN spendings s ON s.item_id = si.id
       GROUP BY si.id, si.title`,
    ),
    getCategorySortOrder(),
  ]);

  const visibleRows = hideLoanReasons
    ? excludeLoanReasons(rows, "payable")
    : rows;

  return sortCategoryRows(visibleRows, sortOrder).map((row) => ({
    label: row.title,
    value: row.title,
  }));
}
