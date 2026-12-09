import { Date, Div, Radio, SButton, Spacer, Span } from "@/components/Elements";
import { Colors } from "@/constants/Colors";
import {
  MODE_LABELS,
  MONTH_DAY_OPTIONS,
  REMINDER_TIME_LABEL,
  WEEKDAY_OPTIONS,
} from "@/hooks/BackEnd/loanReminders/reminderTime";
import type { LoanReminderMode } from "@/hooks/DB/actions/loanReminders";
import { useColorScheme } from "@/hooks/useColorScheme";
import { StyleSheet, TouchableOpacity } from "react-native";

const MODE_ORDER: LoanReminderMode[] = ["monthly", "weekly", "once"];

type ChipProps = {
  label: string;
  selected: boolean;
  color: string;
  onPress: () => void;
};

function Chip({ label, selected, color, onPress }: ChipProps) {
  const colors = Colors[useColorScheme()];

  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[
        styles.chip,
        selected
          ? { backgroundColor: color, borderColor: color }
          : { backgroundColor: "transparent", borderColor: colors.border },
      ]}
    >
      <Span
        type="default"
        style={[styles.chipText, selected ? { color: colors.background } : {}]}
      >
        {label}
      </Span>
    </TouchableOpacity>
  );
}

export interface LoanReminderFormProps {
  title: string;
  mode: LoanReminderMode;
  onModeChange: (mode: LoanReminderMode) => void;
  dayOfMonth: number;
  onDayOfMonthChange: (day: number) => void;
  dayOfWeek: number;
  onDayOfWeekChange: (day: number) => void;
  onceJalaliDate: string;
  onOnceJalaliDateChange: (date: string) => void;
  saving: boolean;
  onSave: () => void;
  onCancel: () => void;
}

/**
 * فرم مشترک ثبت و ویرایش زمان یادآور بده‌بستون (ماهانه، هفتگی یا یک‌بار).
 */
export function LoanReminderForm({
  title,
  mode,
  onModeChange,
  dayOfMonth,
  onDayOfMonthChange,
  dayOfWeek,
  onDayOfWeekChange,
  onceJalaliDate,
  onOnceJalaliDateChange,
  saving,
  onSave,
  onCancel,
}: LoanReminderFormProps) {
  const colors = Colors[useColorScheme()];

  return (
    <Div
      style={[
        styles.formCard,
        { backgroundColor: colors.card, borderColor: colors.divider },
      ]}
    >
      <Span type="defaultMedium" style={styles.formTitle}>
        {title}
      </Span>

      <Spacer height={10} />

      <Radio
        Items={MODE_ORDER.map((item) => MODE_LABELS[item])}
        selectedIndex={MODE_ORDER.indexOf(mode)}
        onChangeValueWithIndex={(_, index) => {
          const nextMode = MODE_ORDER[index];
          if (nextMode) onModeChange(nextMode);
        }}
      />

      <Spacer height={20} />

      {mode === "monthly" && (
        <>
          <Span type="subtitle" style={{ color: colors.muted }}>
            روز ماه (شمسی)
          </Span>
          <Spacer height={8} />
          <Div style={styles.chipGrid}>
            {MONTH_DAY_OPTIONS.map((option) => (
              <Chip
                key={option.value}
                label={option.label}
                selected={dayOfMonth === option.value}
                color={colors.theLightBlue}
                onPress={() => onDayOfMonthChange(option.value)}
              />
            ))}
          </Div>
          <Spacer height={8} />
          <Span type="subtitle" style={{ color: colors.muted }}>
            حواست باشه همه‌ی ماه‌ها ۳۱ روزه نیستن!
          </Span>
        </>
      )}

      {mode === "weekly" && (
        <>
          <Span type="subtitle" style={{ color: colors.muted }}>
            روز هفته
          </Span>
          <Spacer height={8} />
          <Div style={styles.chipGrid}>
            {WEEKDAY_OPTIONS.map((option) => (
              <Chip
                key={option.value}
                label={option.label}
                selected={dayOfWeek === option.value}
                color={colors.theLightBlue}
                onPress={() => onDayOfWeekChange(option.value)}
              />
            ))}
          </Div>
        </>
      )}

      {mode === "once" && (
        <>
          <Span type="subtitle" style={{ color: colors.muted }}>
            تاریخ یادآوری
          </Span>
          <Spacer height={8} />
          <Date
            SelectedDate={onceJalaliDate}
            onDateChange={(date: string) => {
              onOnceJalaliDateChange(date);
            }}
            style={{}}
          />
        </>
      )}

      <Spacer height={14} />

      <Span type="subtitle" style={{ color: colors.muted }}>
        ساعت {REMINDER_TIME_LABEL} یادت میندازم.
      </Span>

      <Spacer height={20} />

      <SButton
        text={saving ? "در حال ذخیره..." : "ذخیره یادآور"}
        onPress={onSave}
        disabled={saving}
      />

      <Spacer height={10} />

      <SButton
        text="انصراف"
        onPress={onCancel}
        disabled={saving}
        style={{
          backgroundColor: "transparent",
          borderWidth: 1.5,
          height: 50,
        }}
      />
    </Div>
  );
}

const styles = StyleSheet.create({
  formCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
  },
  formTitle: {
    fontSize: 16,
  },
  chipGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    minWidth: 44,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1.5,
    alignItems: "center",
  },
  chipText: {
    fontSize: 13,
  },
});
