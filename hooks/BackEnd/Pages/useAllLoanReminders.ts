import { useDataRevision } from "@/hooks/BackEnd/useDataRevision";
import { useShamsiDate } from "@/hooks/BackEnd/useShamsiDate";
import { getLoanRemindersWithLoan } from "@/hooks/DB";
import type { Loan } from "@/hooks/DB/actions/getLoans";
import type {
  LoanReminderMode,
  LoanReminderWithLoan,
} from "@/hooks/DB/actions/loanReminders";
import { useFocusEffect } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner-native";
import {
  deleteLoanReminderRecord,
  persistLoanReminder,
  type ReminderSaveResult,
} from "../loanReminders/reminderActions";
import { getJalaliToday } from "../loanReminders/reminderTime";

export function toLoanFromReminder(reminder: LoanReminderWithLoan): Loan {
  return {
    id: reminder.loan_id,
    type: reminder.loan_type,
    amount: reminder.loan_amount,
    paid_amount: reminder.loan_paid_amount,
    source: reminder.loan_source,
    description: reminder.loan_description,
    start_date: reminder.loan_start_date,
    end_date: reminder.loan_end_date,
    is_settled: reminder.loan_is_settled,
    create_date: reminder.loan_create_date,
  };
}

/**
 * وضعیت و عملیات فهرست همه یادآورهای بده‌بستون در صفحه تنظیمات.
 */
export function useAllLoanReminders() {
  const { toJalali } = useShamsiDate();
  const dataRevision = useDataRevision();

  const [reminders, setReminders] = useState<LoanReminderWithLoan[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [editingReminder, setEditingReminder] =
    useState<LoanReminderWithLoan | null>(null);
  const [mode, setMode] = useState<LoanReminderMode>("monthly");
  const [dayOfMonth, setDayOfMonth] = useState(1);
  const [dayOfWeek, setDayOfWeek] = useState(7);
  const [onceJalaliDate, setOnceJalaliDate] = useState(getJalaliToday());

  const loadReminders = useCallback(async () => {
    try {
      setReminders(await getLoanRemindersWithLoan());
    } catch (error) {
      console.error("[SettingsReminders] ❌ load error:", error);
      toast.error("بارگذاری یادآورها انجام نشد.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const fetchReminders = async () => {
      await loadReminders();
    };

    fetchReminders();
  }, [loadReminders, dataRevision]);

  useFocusEffect(
    useCallback(() => {
      loadReminders();
    }, [loadReminders]),
  );

  const openEditForm = useCallback(
    (reminder: LoanReminderWithLoan) => {
      setEditingReminder(reminder);
      setMode(reminder.mode);
      setDayOfMonth(reminder.day_of_month ?? 1);
      setDayOfWeek(reminder.day_of_week ?? 7);
      setOnceJalaliDate(
        reminder.once_date ? toJalali(reminder.once_date) : getJalaliToday(),
      );
    },
    [toJalali],
  );

  const closeForm = useCallback(() => {
    setEditingReminder(null);
  }, []);

  const saveReminder = useCallback(async (): Promise<ReminderSaveResult> => {
    if (!editingReminder || saving) return "error";

    setSaving(true);
    try {
      const result = await persistLoanReminder(
        {
          id: editingReminder.loan_id,
          source: editingReminder.loan_source,
          type: editingReminder.loan_type,
          amount: editingReminder.loan_amount,
          paid_amount: editingReminder.loan_paid_amount,
        },
        { mode, dayOfMonth, dayOfWeek, onceJalaliDate },
        editingReminder,
      );

      if (result === "saved") {
        await loadReminders();
        setEditingReminder(null);
      }

      return result;
    } finally {
      setSaving(false);
    }
  }, [
    editingReminder,
    saving,
    mode,
    dayOfMonth,
    dayOfWeek,
    onceJalaliDate,
    loadReminders,
  ]);

  const removeReminder = useCallback(
    async (reminder: LoanReminderWithLoan): Promise<boolean> => {
      setSaving(true);
      try {
        const deleted = await deleteLoanReminderRecord(reminder);
        if (deleted) {
          if (editingReminder?.id === reminder.id) {
            setEditingReminder(null);
          }
          await loadReminders();
        }
        return deleted;
      } finally {
        setSaving(false);
      }
    },
    [editingReminder?.id, loadReminders],
  );

  return {
    reminders,
    loading,
    saving,
    editingReminder,
    mode,
    setMode,
    dayOfMonth,
    setDayOfMonth,
    dayOfWeek,
    setDayOfWeek,
    onceJalaliDate,
    setOnceJalaliDate,
    openEditForm,
    closeForm,
    saveReminder,
    removeReminder,
  };
}
