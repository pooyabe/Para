import { getDbConnection } from "../helpers";
import { getCategorySortOrder, sortCategoryRows } from "./categorySort";
import { excludeLoanReasons } from "./loanQueries";

type OptionItem = {
  label: string;
  value: string;
};

type IncomeReasonsConfig = {
  /**
   * دلیل‌های خودکار وام‌ها در فهرست دلیل فرم درآمد جدید نمایش داده نمی‌شوند.
   * پیش‌فرض (مثلاً در ویرایش تراکنش) همه موارد است.
   */
  hideLoanReasons?: boolean;
};

export async function getIncomeReasons({
  hideLoanReasons = false,
}: IncomeReasonsConfig = {}): Promise<OptionItem[]> {
  const db = await getDbConnection();

  const [rows, sortOrder] = await Promise.all([
    db.getAllAsync<{ id: number; title: string; usageCount: number }>(
      `SELECT ir.id, ir.title, COUNT(i.id) AS usageCount
       FROM income_reasons ir
       LEFT JOIN incomes i ON i.reason_id = ir.id
       GROUP BY ir.id, ir.title`,
    ),
    getCategorySortOrder(),
  ]);

  const visibleRows = hideLoanReasons
    ? excludeLoanReasons(rows, "receivable")
    : rows;

  return sortCategoryRows(visibleRows, sortOrder).map((row) => ({
    label: row.title,
    value: row.title,
  }));
}

export async function getIncomeDestinations(): Promise<OptionItem[]> {
  const db = await getDbConnection();

  const [rows, sortOrder] = await Promise.all([
    db.getAllAsync<{ id: number; title: string; usageCount: number }>(
      `SELECT idst.id, idst.title, COUNT(i.id) AS usageCount
       FROM income_destinations idst
       LEFT JOIN incomes i ON i.destination_id = idst.id
       GROUP BY idst.id, idst.title`,
    ),
    getCategorySortOrder(),
  ]);

  return sortCategoryRows(rows, sortOrder).map((row) => ({
    label: row.title,
    value: row.title,
  }));
}
