import { useShamsiDate } from "@/hooks/BackEnd/useShamsiDate";
import { getLoanReminders } from "@/hooks/DB";
import type { Loan } from "@/hooks/DB/actions/getLoans";
import type {
  LoanReminder,
  LoanReminderMode,
} from "@/hooks/DB/actions/loanReminders";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner-native";
import {
  deleteLoanReminderRecord,
  persistLoanReminder,
  type ReminderSaveResult,
} from "../loanReminders/reminderActions";
import { getJalaliToday, getTodayWeekday } from "../loanReminders/reminderTime";

export type { ReminderSaveResult };

/**
 * وضعیت و عملیات صفحه یادآورهای یک مورد بده‌بستون.
 */
export function useLoanReminders(loan: Loan | null) {
  const { toJalali } = useShamsiDate();

  const [reminders, setReminders] = useState<LoanReminder[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingReminder, setEditingReminder] = useState<LoanReminder | null>(
    null,
  );
  const [mode, setMode] = useState<LoanReminderMode>("monthly");
  const [dayOfMonth, setDayOfMonth] = useState(1);
  const [dayOfWeek, setDayOfWeek] = useState(7);
  const [onceJalaliDate, setOnceJalaliDate] = useState(getJalaliToday());

  const loadReminders = useCallback(async () => {
    if (!loan) {
      setReminders([]);
      setLoading(false);
      return;
    }

    try {
      setReminders(await getLoanReminders(loan.id));
    } catch (error) {
      console.error("[LoanReminders] ❌ load error:", error);
      toast.error("بارگذاری یادآورها انجام نشد.");
    } finally {
      setLoading(false);
    }
  }, [loan]);

  useEffect(() => {
    // مثل بقیه صفحه‌ها، بارگذاری اولیه در یک تابع async داخل افکت انجام می‌شود.
    const fetchReminders = async () => {
      await loadReminders();
    };

    fetchReminders();
  }, [loadReminders]);

  const openCreateForm = useCallback(() => {
    const today = getJalaliToday();

    setEditingReminder(null);
    setMode("monthly");
    setDayOfMonth(Number(today.split("/")[2]));
    setDayOfWeek(getTodayWeekday());
    setOnceJalaliDate(today);
    setIsFormOpen(true);
  }, []);

  const openEditForm = useCallback(
    (reminder: LoanReminder) => {
      setEditingReminder(reminder);
      setMode(reminder.mode);
      setDayOfMonth(reminder.day_of_month ?? 1);
      setDayOfWeek(reminder.day_of_week ?? 7);
      setOnceJalaliDate(
        reminder.once_date ? toJalali(reminder.once_date) : getJalaliToday(),
      );
      setIsFormOpen(true);
    },
    [toJalali],
  );

  const closeForm = useCallback(() => {
    setIsFormOpen(false);
    setEditingReminder(null);
  }, []);

  const saveReminder = useCallback(async (): Promise<ReminderSaveResult> => {
    if (!loan || saving) return "error";

    setSaving(true);
    try {
      const result = await persistLoanReminder(
        {
          id: loan.id,
          source: loan.source,
          type: loan.type,
          amount: loan.amount,
          paid_amount: loan.paid_amount,
        },
        { mode, dayOfMonth, dayOfWeek, onceJalaliDate },
        editingReminder,
      );

      if (result === "saved") {
        await loadReminders();
        setIsFormOpen(false);
        setEditingReminder(null);
      }

      return result;
    } finally {
      setSaving(false);
    }
  }, [
    loan,
    mode,
    dayOfMonth,
    dayOfWeek,
    onceJalaliDate,
    editingReminder,
    saving,
    loadReminders,
  ]);

  const removeReminder = useCallback(
    async (reminder: LoanReminder): Promise<boolean> => {
      setSaving(true);
      try {
        const deleted = await deleteLoanReminderRecord(reminder);
        if (deleted) {
          await loadReminders();
        }
        return deleted;
      } finally {
        setSaving(false);
      }
    },
    [loadReminders],
  );

  return {
    reminders,
    loading,
    saving,
    isFormOpen,
    editingReminder,
    mode,
    setMode,
    dayOfMonth,
    setDayOfMonth,
    dayOfWeek,
    setDayOfWeek,
    onceJalaliDate,
    setOnceJalaliDate,
    openCreateForm,
    openEditForm,
    closeForm,
    saveReminder,
    removeReminder,
  };
}
