import {
  Div,
  IconSymbol,
  Mother,
  SButton,
  Spacer,
  Span,
} from "@/components/Elements";
import { LoanReminderForm } from "@/components/pageParts/LoanReminderForm";
import {
  SettingsCard,
  SettingsCardDivider,
  SettingsPageHeader,
} from "@/components/pageParts/SettingsTemplate";
import { Colors } from "@/constants/Colors";
import {
  toLoanFromReminder,
  useAllLoanReminders,
} from "@/hooks/BackEnd/Pages/useAllLoanReminders";
import { isLoanReminderNotificationsSupported } from "@/hooks/BackEnd/loanReminders/reminderNotifications";
import {
  describeLoanReminder,
  isOneTimeReminderPassed,
  MODE_LABELS,
  REMINDER_TIME_LABEL,
  toPersianDigits,
} from "@/hooks/BackEnd/loanReminders/reminderTime";
import type { LoanReminderWithLoan } from "@/hooks/DB/actions/loanReminders";
import { useColorScheme } from "@/hooks/useColorScheme";
import { router } from "expo-router";
import { Fragment, useMemo } from "react";
import { Alert, ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type LoanReminderGroup = {
  loanId: number;
  loanSource: string;
  loanType: "receivable" | "payable";
  loanAmount: number;
  loanPaidAmount: number;
  loanIsSettled: boolean;
  reminders: LoanReminderWithLoan[];
};

function groupRemindersByLoan(
  reminders: LoanReminderWithLoan[],
): LoanReminderGroup[] {
  const map = new Map<number, LoanReminderGroup>();

  for (const reminder of reminders) {
    const existing = map.get(reminder.loan_id);
    if (existing) {
      existing.reminders.push(reminder);
    } else {
      map.set(reminder.loan_id, {
        loanId: reminder.loan_id,
        loanSource: reminder.loan_source,
        loanType: reminder.loan_type,
        loanAmount: reminder.loan_amount,
        loanPaidAmount: reminder.loan_paid_amount,
        loanIsSettled: reminder.loan_is_settled === 1,
        reminders: [reminder],
      });
    }
  }

  return Array.from(map.values());
}

export default function RemindersSettingsPage() {
  const colors = Colors[useColorScheme()];
  const insets = useSafeAreaInsets();

  const {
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
  } = useAllLoanReminders();

  const groups = useMemo(() => groupRemindersByLoan(reminders), [reminders]);

  const handleDeleteReminder = (reminder: LoanReminderWithLoan) => {
    Alert.alert("حذف یادآور", `یادآور «${reminder.loan_source}» حذف بشه؟`, [
      { text: "لغو", style: "cancel" },
      {
        text: "حذف",
        style: "destructive",
        onPress: () => {
          removeReminder(reminder);
        },
      },
    ]);
  };

  const handleOpenLoanReminders = (reminder: LoanReminderWithLoan) => {
    router.navigate({
      pathname: "/loans/reminders",
      params: { loan: JSON.stringify(toLoanFromReminder(reminder)) },
    });
  };

  const handleGoToLoans = () => {
    router.navigate("/(tabs)/loans");
  };

  return (
    <Mother style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Math.max(32, insets.bottom + 16) },
        ]}
      >
        <SettingsPageHeader
          icon="notifications-outline"
          title="یادآورها"
          subtitle={`یادآورهای وام‌ها و طلب‌هایت را اینجا ببین، ویرایش یا حذف کن. اعلان‌ها ساعت ${REMINDER_TIME_LABEL} بدون نیاز به اینترنت ارسال می‌شن.`}
        />

        <Spacer height={16} />

        {!isLoanReminderNotificationsSupported() && (
          <>
            <Div
              style={[
                styles.noticeCard,
                {
                  backgroundColor: colors.cardAlt,
                  borderColor: colors.divider,
                },
              ]}
            >
              <Span
                type="defaultMedium"
                style={[styles.noticeTitle, { color: colors.theOrange }]}
              >
                اعلان در این نسخه فعال نیست
              </Span>
              <Span
                type="default"
                style={[styles.noticeText, { color: colors.muted }]}
              >
                برای دریافت یادآور باید نسخه نصب‌شده اپ روی گوشی اجرا شود. در
                این حالت می‌توانی یادآورها را ببینی و حذف کنی، اما ویرایش یا ثبت
                جدید انجام نمی‌شود.
              </Span>
            </Div>

            <Spacer height={16} />
          </>
        )}

        {loading && (
          <Div style={styles.loadingContainer}>
            <Span style={{ color: colors.muted }}>در حال خواندن یادآورها…</Span>
          </Div>
        )}

        {!loading && reminders.length === 0 && (
          <Div
            style={[
              styles.guideCard,
              { backgroundColor: colors.card, borderColor: colors.divider },
            ]}
          >
            <Div
              style={[
                styles.guideIconFrame,
                { backgroundColor: colors.infoBackground },
              ]}
            >
              <IconSymbol
                type="Ionicons"
                name="notifications-outline"
                size={42}
                color={colors.tint}
              />
            </Div>

            <Span type="defaultBold" style={styles.guideTitle}>
              هنوز یادآوری‌ای تنظیم نکردی
            </Span>

            <Span style={[styles.guideText, { color: colors.muted }]}>
              برای اینکه سررسید قسط‌ها یا زمان پس‌گرفتن طلب‌هات فراموش نشه،
              می‌تونی برای هر وام یا طلب یک یادآور یک‌باره، هفتگی یا ماهانه
              بسازی تا سر ساعت {REMINDER_TIME_LABEL} کاملاً آفلاین بهت یادآوری
              کنیم.
            </Span>

            <Div
              style={[
                styles.guideTipBox,
                {
                  backgroundColor: colors.cardAlt,
                  borderColor: colors.divider,
                },
              ]}
            >
              <IconSymbol
                type="Ionicons"
                name="notifications-circle-outline"
                size={22}
                color={colors.theOrange}
              />
              <Span
                type="subtitle"
                style={[styles.guideTipText, { color: colors.text }]}
              >
                توی صفحه بده‌بستون، روی آیکون زنگ کنار هر وام یا طلب بزن و زمان
                یادآور رو انتخاب کن.
              </Span>
            </Div>

            <SButton
              text="رفتن به بده‌بستون"
              onPress={handleGoToLoans}
              style={styles.guideButton}
            />
          </Div>
        )}

        {!loading && reminders.length > 0 && (
          <>
            <Span style={[styles.sectionHint, { color: colors.muted }]}>
              {`${toPersianDigits(reminders.length)} یادآور برای ${toPersianDigits(groups.length)} مورد`}
            </Span>

            <Spacer height={10} />

            <SettingsCard>
              {groups.map((group, index) => {
                const isReceivable = group.loanType === "receivable";
                const typeColor = isReceivable
                  ? colors.theLightBlue
                  : colors.theRed;
                const typeBg = isReceivable
                  ? colors.infoBackground
                  : colors.dangerBackground;
                const remaining = Math.max(
                  group.loanAmount - group.loanPaidAmount,
                  0,
                );
                const firstReminder = group.reminders[0];

                return (
                  <Fragment key={group.loanId}>
                    <Div style={styles.groupSection}>
                      <Div style={styles.groupHeader}>
                        <Div style={styles.groupTitleArea}>
                          <Div style={styles.groupBadgesRow}>
                            <Span
                              type="subtitle"
                              style={[
                                styles.badge,
                                { color: typeColor, backgroundColor: typeBg },
                              ]}
                            >
                              {isReceivable ? "طلب" : "بدهی"}
                            </Span>
                            {group.loanIsSettled && (
                              <Span
                                type="subtitle"
                                style={[
                                  styles.badge,
                                  {
                                    color: colors.income,
                                    backgroundColor: colors.successBackground,
                                  },
                                ]}
                              >
                                تسویه‌شده
                              </Span>
                            )}
                          </Div>
                          <Span
                            type="defaultSemiBold"
                            style={styles.groupSource}
                            numberOfLines={2}
                          >
                            {group.loanSource}
                          </Span>
                          {!group.loanIsSettled && (
                            <Span
                              type="subtitle"
                              style={{ color: colors.muted }}
                            >
                              مانده: {remaining.toLocaleString("fa-IR")} تومان
                            </Span>
                          )}
                        </Div>

                        {firstReminder && (
                          <TouchableOpacity
                            accessibilityRole="button"
                            accessibilityLabel={`مدیریت یادآورهای ${group.loanSource}`}
                            onPress={() =>
                              handleOpenLoanReminders(firstReminder)
                            }
                            style={[
                              styles.manageButton,
                              { borderColor: colors.tint },
                            ]}
                          >
                            <IconSymbol
                              type="Ionicons"
                              name="add-outline"
                              size={16}
                              color={colors.tint}
                            />
                            <Span
                              type="subtitle"
                              style={{ color: colors.tint }}
                            >
                              افزودن
                            </Span>
                          </TouchableOpacity>
                        )}
                      </Div>

                      <Div style={styles.reminderList}>
                        {group.reminders.map((reminder) =>
                          editingReminder?.id === reminder.id ? (
                            <LoanReminderForm
                              key={reminder.id}
                              title={`ویرایش یادآور ${group.loanSource}`}
                              mode={mode}
                              onModeChange={setMode}
                              dayOfMonth={dayOfMonth}
                              onDayOfMonthChange={setDayOfMonth}
                              dayOfWeek={dayOfWeek}
                              onDayOfWeekChange={setDayOfWeek}
                              onceJalaliDate={onceJalaliDate}
                              onOnceJalaliDateChange={setOnceJalaliDate}
                              saving={saving}
                              onSave={saveReminder}
                              onCancel={closeForm}
                            />
                          ) : (
                            <Div
                              key={reminder.id}
                              style={[
                                styles.reminderRow,
                                {
                                  backgroundColor: colors.cardAlt,
                                  borderColor: colors.divider,
                                },
                              ]}
                            >
                              <Div style={styles.reminderInfo}>
                                <Div style={styles.reminderBadgeRow}>
                                  <Span
                                    type="subtitle"
                                    style={[
                                      styles.badge,
                                      {
                                        color: colors.theLightBlue,
                                        backgroundColor: colors.infoBackground,
                                      },
                                    ]}
                                  >
                                    {MODE_LABELS[reminder.mode]}
                                  </Span>
                                  {isOneTimeReminderPassed(reminder) && (
                                    <Span
                                      type="subtitle"
                                      style={{
                                        color: colors.theOrange,
                                        fontWeight: "bold",
                                      }}
                                    >
                                      پایان‌یافته
                                    </Span>
                                  )}
                                </Div>
                                <Span
                                  type="default"
                                  style={styles.reminderText}
                                >
                                  {describeLoanReminder(reminder)}
                                </Span>
                              </Div>

                              <Div style={styles.reminderActions}>
                                <TouchableOpacity
                                  accessibilityRole="button"
                                  accessibilityLabel={`ویرایش یادآور ${group.loanSource}`}
                                  onPress={() => openEditForm(reminder)}
                                  disabled={saving}
                                  style={styles.iconAction}
                                >
                                  <IconSymbol
                                    type="Ionicons"
                                    name="create-outline"
                                    size={20}
                                    color={colors.theLightBlue}
                                  />
                                </TouchableOpacity>
                                <TouchableOpacity
                                  accessibilityRole="button"
                                  accessibilityLabel={`حذف یادآور ${group.loanSource}`}
                                  onPress={() => handleDeleteReminder(reminder)}
                                  disabled={saving}
                                  style={styles.iconAction}
                                >
                                  <IconSymbol
                                    type="Ionicons"
                                    name="trash-outline"
                                    size={20}
                                    color={colors.theRed}
                                  />
                                </TouchableOpacity>
                              </Div>
                            </Div>
                          ),
                        )}
                      </Div>
                    </Div>

                    {index < groups.length - 1 && (
                      <SettingsCardDivider inset={16} />
                    )}
                  </Fragment>
                );
              })}
            </SettingsCard>

            <Spacer height={16} />

            <SButton
              text="مدیریت در بده‌بستون"
              onPress={handleGoToLoans}
              style={{
                backgroundColor: "transparent",
                borderWidth: 1.5,
                height: 52,
              }}
            />
          </>
        )}
      </ScrollView>
    </Mother>
  );
}

const styles = StyleSheet.create({
  container: { direction: "rtl" },
  content: { paddingTop: 12 },
  noticeCard: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    rowGap: 6,
  },
  noticeTitle: { fontSize: 14 },
  noticeText: { fontSize: 13, lineHeight: 22 },
  loadingContainer: {
    alignItems: "center",
    paddingVertical: 32,
  },
  guideCard: {
    borderWidth: 1,
    borderRadius: 24,
    padding: 24,
    alignItems: "center",
    rowGap: 14,
  },
  guideIconFrame: {
    width: 88,
    height: 88,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  guideTitle: {
    fontSize: 18,
    textAlign: "center",
  },
  guideText: {
    fontSize: 14,
    lineHeight: 24,
    textAlign: "justify",
  },
  guideTipBox: {
    width: "100%",
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    columnGap: 10,
  },
  guideTipText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 21,
    textAlign: "justify",
  },
  guideButton: {
    marginTop: 4,
    height: 54,
  },
  sectionHint: { fontSize: 13 },
  groupSection: {
    padding: 16,
    rowGap: 12,
  },
  groupHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    columnGap: 10,
  },
  groupTitleArea: {
    flex: 1,
    rowGap: 4,
  },
  groupBadgesRow: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 6,
  },
  badge: {
    overflow: "hidden",
    borderRadius: 100,
    paddingHorizontal: 10,
    paddingVertical: 2,
    fontSize: 12,
  },
  groupSource: {
    fontSize: 16,
  },
  manageButton: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 4,
    borderWidth: 1.5,
    borderRadius: 100,
    paddingHorizontal: 12,
    height: 32,
  },
  reminderList: {
    rowGap: 8,
  },
  reminderRow: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    columnGap: 10,
  },
  reminderInfo: {
    flex: 1,
    rowGap: 6,
  },
  reminderBadgeRow: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 8,
  },
  reminderText: {
    fontSize: 13,
    lineHeight: 20,
  },
  reminderActions: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 6,
  },
  iconAction: {
    padding: 6,
  },
});
