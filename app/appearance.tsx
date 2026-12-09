import {
  Div,
  Mother,
  Radio,
  Spacer,
  Span,
} from "@/components/Elements";
import {
  SettingsCard,
  SettingsCardDivider,
  SettingsIconBadge,
  SettingsPageHeader,
} from "@/components/pageParts/SettingsTemplate";
import { Colors } from "@/constants/Colors";
import {
  CATEGORY_SORT_OPTIONS,
  useCategorySortPreference,
} from "@/hooks/BackEnd/useCategorySortPreference";
import type { CategorySortOrder } from "@/hooks/DB/actions/categorySort";
import { useColorScheme } from "@/hooks/useColorScheme";
import {
  THEME_PREFERENCES,
  useTheme,
  type ThemePreference,
} from "@/hooks/useTheme";
import { ScrollView, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const THEME_LABELS: Record<ThemePreference, string> = {
  light: "روشن",
  dark: "تیره",
  system: "سیستم",
};

const THEME_HINTS: Record<ThemePreference, string> = {
  light: "برنامه همیشه با تم روشن باز می‌شه.",
  dark: "برنامه همیشه با تم تیره باز می‌شه.",
  system: "تم بر اساس تنظیمات دستگاهت انتخاب می‌شه.",
};

const CATEGORY_SORT_LABELS: Record<CategorySortOrder, string> = {
  name: "نام (الفبایی)",
  most_used: "پراستفاده‌ترین",
};

const CATEGORY_SORT_HINTS: Record<CategorySortOrder, string> = {
  name: "دسته‌بندی‌ها در انتخاب‌گرها به ترتیب حروف الفبا نمایش داده می‌شن.",
  most_used:
    "دسته‌بندی‌هایی که بیشتر استفاده کردی بالاتر نمایش داده می‌شن.",
};

export default function AppearancePage() {
  const colors = Colors[useColorScheme()];
  const insets = useSafeAreaInsets();

  const { themePreference, setThemePreference } = useTheme();
  const { sortOrder, selectSortOrder } = useCategorySortPreference();

  const themeSelectedIndex = Math.max(
    THEME_PREFERENCES.indexOf(themePreference),
    0,
  );
  const sortSelectedIndex = Math.max(
    CATEGORY_SORT_OPTIONS.indexOf(sortOrder),
    0,
  );

  return (
    <Mother style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Math.max(32, insets.bottom + 16) },
        ]}
      >
        <SettingsPageHeader
          icon="color-palette-outline"
          title="ظاهر برنامه"
          subtitle="تم رنگی برنامه و ترتیب نمایش دسته‌بندی‌ها را از اینجا تنظیم کن."
        />

        <Spacer height={20} />

        <SettingsCard>
          {/* Theme */}
          <Div style={styles.section}>
            <Div style={styles.sectionHeader}>
              <SettingsIconBadge icon="color-palette-outline" />
              <Span type="defaultSemiBold" style={styles.sectionTitle}>
                تم برنامه
              </Span>
            </Div>

            <Div style={{ direction: "ltr", marginTop: -6 }}>
              <Radio
                Items={THEME_PREFERENCES.map(
                  (preference) => THEME_LABELS[preference],
                )}
                selectedIndex={themeSelectedIndex}
                onChangeValueWithIndex={(_, index) => {
                  const nextTheme = THEME_PREFERENCES[index];
                  if (nextTheme) setThemePreference(nextTheme);
                }}
              />
            </Div>

            <Spacer height={14} />

            <Span type="subtitle" style={[styles.hint, { color: colors.muted }]}>
              {THEME_HINTS[themePreference]}
            </Span>
          </Div>

          <SettingsCardDivider />

          {/* Category sort order */}
          <Div style={styles.section}>
            <Div style={styles.sectionHeader}>
              <SettingsIconBadge icon="swap-vertical-outline" />
              <Span type="defaultSemiBold" style={styles.sectionTitle}>
                ترتیب نمایش دسته‌بندی‌ها
              </Span>
            </Div>

            <Div style={{ direction: "ltr", marginTop: -6 }}>
              <Radio
                Items={CATEGORY_SORT_OPTIONS.map(
                  (option) => CATEGORY_SORT_LABELS[option],
                )}
                selectedIndex={sortSelectedIndex}
                onChangeValueWithIndex={(_, index) => {
                  const nextOrder = CATEGORY_SORT_OPTIONS[index];
                  if (nextOrder) selectSortOrder(nextOrder);
                }}
              />
            </Div>

            <Spacer height={14} />

            <Span type="subtitle" style={[styles.hint, { color: colors.muted }]}>
              {CATEGORY_SORT_HINTS[sortOrder]}
            </Span>
          </Div>
        </SettingsCard>
      </ScrollView>
    </Mother>
  );
}

const styles = StyleSheet.create({
  container: { direction: "rtl" },
  content: { paddingTop: 12 },
  section: {
    paddingVertical: 18,
    paddingHorizontal: 18,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 12,
  },
  sectionTitle: {
    flexShrink: 1,
    fontSize: 16,
    textAlign: "right",
  },
  hint: {
    textAlign: "center",
    lineHeight: 20,
  },
});
