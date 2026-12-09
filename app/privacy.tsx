import { Div, Mother, Spacer, Span } from "@/components/Elements";
import {
  SettingsCard,
  SettingsCardDivider,
  SettingsIconBadge,
  SettingsPageHeader,
} from "@/components/pageParts/SettingsTemplate";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import { Fragment } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const sections = [
  {
    title: "ذخیره‌سازی فقط روی دستگاه",
    icon: "phone-portrait-outline" as const,
    body: "اطلاعات مالی، تراکنش‌ها و وام‌هایی که در پارا ثبت می‌کنی، در پایگاه داده محلی روی همین گوشی ذخیره می‌شوند و فقط برای نمایش و مدیریت اطلاعات داخل برنامه استفاده می‌شوند.",
  },
  {
    title: "هیچ بارگذاری یا ارسال به سرور نداریم",
    icon: "cloud-offline-outline" as const,
    body: "پارا کاملاً آفلاین است. برنامه اطلاعاتت را به هیچ سروری ارسال یا بارگذاری نمی‌کند و برای استفاده به حساب کاربری یا اتصال اینترنت نیاز ندارد.",
  },
  {
    title: "پشتیبان‌گیری در اختیار توست",
    icon: "document-text-outline" as const,
    body: "اگر از اطلاعات خروجی بگیری، فایل پشتیبان با انتخاب خودت در محل ذخیره‌سازی دستگاه قرار می‌گیرد. مسئول نگهداری و به‌اشتراک‌نگذاشتن آن فایل خودت هستی؛ پارا آن را جایی ارسال نمی‌کند.",
  },
  {
    title: "حذف اطلاعات",
    icon: "trash-outline" as const,
    body: "با گزینه پاک کردن همه داده‌ها در تنظیمات، اطلاعات ذخیره‌شده در برنامه از دستگاه حذف می‌شوند. این کار برگشت‌پذیر نیست؛ اگر به اطلاعات نیاز داری، پیش از آن فایل پشتیبان بگیر.",
  },
];

export default function PrivacyPolicyPage() {
  const colors = Colors[useColorScheme()];
  const insets = useSafeAreaInsets();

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
          icon="shield-checkmark-outline"
          title="سیاست حفظ حریم خصوصی"
          subtitle="پول و اطلاعاتت فقط مال خودته"
        />

        <Spacer height={20} />

        <SettingsCard>
          {sections.map((section, index) => (
            <Fragment key={section.title}>
              <Div style={styles.section}>
                <Div style={styles.sectionHeading}>
                  <SettingsIconBadge icon={section.icon} />
                  <Span type="defaultSemiBold" style={styles.sectionTitle}>
                    {section.title}
                  </Span>
                </Div>
                <Span style={[styles.body, { color: colors.text }]}>
                  {section.body}
                </Span>
              </Div>

              {index < sections.length - 1 && <SettingsCardDivider />}
            </Fragment>
          ))}
        </SettingsCard>

        <Spacer height={20} />
        <Span type="subtitle" style={[styles.signoff, { color: colors.muted }]}>
          حریم خصوصی، اصل کار پاراست.
        </Span>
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
    rowGap: 12,
  },
  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 12,
  },
  sectionTitle: {
    flexShrink: 1,
    fontSize: 16,
    textAlign: "right",
  },
  body: { textAlign: "justify", lineHeight: 28, fontSize: 15 },
  signoff: { textAlign: "center" },
});
