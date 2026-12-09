import {
  addLoanReminder,
  deleteLoanReminder,
  parseLoanReminderNotificationIds,
  setLoanReminderNotificationIds,
  updateLoanReminder,
  type LoanReminder,
  type LoanReminderInput,
  type LoanReminderMode,
} from "@/hooks/DB";
import { toast } from "sonner-native";
import {
  cancelLoanReminderNotifications,
  ensureLoanReminderPermission,
  isLoanReminderNotificationsSupported,
  scheduleLoanReminderNotifications,
  type LoanReminderNotificationTarget,
} from "./reminderNotifications";
import {
  getOnceReminderDateTime,
  toGregorianDateString,
} from "./reminderTime";

export type ReminderSaveResult =
  | "saved"
  | "invalid"
  | "permission"
  | "unsupported"
  | "error";

export interface ReminderDraft {
  mode: LoanReminderMode;
  dayOfMonth: number;
  dayOfWeek: number;
  onceJalaliDate: string;
}

/**
 * ذخیره یا ویرایش یک یادآور بده‌بستون به همراه زمان‌بندی اعلان سیستم‌عامل.
 *
 * ترتیب کارها برای حفظ یکپارچگی: اول اعلان‌ها در سیستم‌عامل زمان‌بندی می‌شوند،
 * بعد ردیف پایگاه داده ثبت می‌شود و در پایان اعلان‌های قدیمی لغو می‌شوند.
 * اگر هر مرحله شکست بخورد، اثرهای مراحل قبلی برگردانده می‌شوند.
 */
export async function persistLoanReminder(
  target: LoanReminderNotificationTarget,
  draft: ReminderDraft,
  editingReminder: LoanReminder | null,
): Promise<ReminderSaveResult> {
  if (!isLoanReminderNotificationsSupported()) {
    toast.error(
      "در این نسخه از برنامه امکان ثبت یادآور نیست؛ نسخه نصب‌شده اپ روی گوشی را اجرا کنید.",
    );
    return "unsupported";
  }

  const { mode, dayOfMonth, dayOfWeek, onceJalaliDate } = draft;

  if (mode === "monthly" && (dayOfMonth < 1 || dayOfMonth > 31)) {
    toast.warning("روز ماه را انتخاب کنید.");
    return "invalid";
  }

  if (mode === "weekly" && (dayOfWeek < 1 || dayOfWeek > 7)) {
    toast.warning("روز هفته را انتخاب کنید.");
    return "invalid";
  }

  const onceDate = mode === "once" ? toGregorianDateString(onceJalaliDate) : null;

  if (
    mode === "once" &&
    (!onceDate || getOnceReminderDateTime(onceDate).getTime() <= Date.now())
  ) {
    toast.warning("زمان این یادآور گذشته است؛ روز دیگری انتخاب کنید.");
    return "invalid";
  }

  try {
    if (!(await ensureLoanReminderPermission())) {
      toast.error("برای دریافت یادآور باید اعلان‌های پارا فعال باشند.");
      return "permission";
    }

    const input: LoanReminderInput = {
      mode,
      onceDate,
      dayOfMonth: mode === "monthly" ? dayOfMonth : null,
      dayOfWeek: mode === "weekly" ? dayOfWeek : null,
    };

    const schedule = {
      mode,
      once_date: onceDate,
      day_of_month: input.dayOfMonth ?? null,
      day_of_week: input.dayOfWeek ?? null,
    };

    if (editingReminder) {
      const previousIds = parseLoanReminderNotificationIds(
        editingReminder.notification_ids,
      );

      const newIds = await scheduleLoanReminderNotifications(target, {
        id: editingReminder.id,
        ...schedule,
      });

      try {
        await updateLoanReminder(editingReminder.id, {
          ...input,
          notificationIds: newIds,
        });
      } catch (error) {
        // زمان‌بندی قبلی برگردانده می‌شود تا اعلان‌ها با پایگاه داده هم‌خوان بمانند.
        await cancelLoanReminderNotifications(newIds);
        try {
          await scheduleLoanReminderNotifications(target, editingReminder);
        } catch (restoreError) {
          console.warn("[LoanReminders] restore failed:", restoreError);
        }
        throw error;
      }

      await cancelLoanReminderNotifications(
        previousIds.filter((identifier) => !newIds.includes(identifier)),
      );
    } else {
      // ردیف اول ثبت می‌شود تا شناسه یکتای اعلان‌های این یادآور مشخص باشد.
      const reminderId = await addLoanReminder(target.id, input);
      let newIds: string[] = [];

      try {
        newIds = await scheduleLoanReminderNotifications(target, {
          id: reminderId,
          ...schedule,
        });
        await setLoanReminderNotificationIds(reminderId, newIds);
      } catch (error) {
        await cancelLoanReminderNotifications(newIds);
        await deleteLoanReminder(reminderId);
        throw error;
      }
    }

    toast.success(
      editingReminder ? "یادآور ویرایش شد." : "یادآور با موفقیت ثبت شد.",
    );
    return "saved";
  } catch (error) {
    console.error("[LoanReminders] ❌ save error:", error);
    toast.error("ثبت یادآور انجام نشد.");
    return "error";
  }
}

/**
 * حذف یادآور و لغو اعلان‌های زمان‌بندی‌شده مرتبط با آن.
 */
export async function deleteLoanReminderRecord(
  reminder: LoanReminder,
): Promise<boolean> {
  try {
    await cancelLoanReminderNotifications(
      parseLoanReminderNotificationIds(reminder.notification_ids),
    );
    await deleteLoanReminder(reminder.id);
    toast.success("یادآور حذف شد.");
    return true;
  } catch (error) {
    console.error("[LoanReminders] ❌ delete error:", error);
    toast.error("حذف یادآور انجام نشد.");
    return false;
  }
}
