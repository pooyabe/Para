import { Div, IconSymbol, Mother, Spacer, Span } from "@/components/Elements";
import {
  SettingsCard,
  SettingsCardDivider,
  SettingsIconBadge,
  SettingsPageHeader,
  type SettingsIoniconsName,
} from "@/components/pageParts/SettingsTemplate";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import Constants from "expo-constants";
import { router, type Href } from "expo-router";
import { Fragment } from "react";
import { ScrollView, StyleSheet, TouchableOpacity } from "react-native";

type SettingsItem = {
  title: string;
  route: Href;
  icon: SettingsIoniconsName;
};

const SETTINGS_ITEMS: SettingsItem[] = [
  {
    title: "ظاهر برنامه",
    route: "/appearance",
    icon: "color-palette-outline",
  },
  {
    title: "دسته‌بندی‌ها",
    route: "/categories",
    icon: "pricetags-outline",
  },
  {
    title: "یادآورها",
    route: "/reminders",
    icon: "notifications-outline",
  },
  {
    title: "داده‌ها و پشتیبان",
    route: "/data",
    icon: "file-tray-full-outline",
  },
  {
    title: "راهنما",
    route: "/help",
    icon: "book-outline",
  },
  {
    title: "امانت داری",
    route: "/privacy",
    icon: "shield-checkmark-outline",
  },
];

export default function SettingsPage() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  return (
    <Mother>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Div style={styles.container}>
          <Spacer height={20} />

          <SettingsPageHeader icon="settings-outline" title="تنظیمات" />

          <Spacer height={24} />

          <SettingsCard>
            {SETTINGS_ITEMS.map((item, index) => (
              <Fragment key={String(item.route)}>
                <TouchableOpacity
                  accessibilityRole="button"
                  activeOpacity={0.7}
                  onPress={() => router.navigate(item.route)}
                  style={styles.listItem}
                >
                  <Div style={styles.itemContent}>
                    <SettingsIconBadge icon={item.icon} />
                    <Span type="defaultSemiBold" style={styles.itemTitle}>
                      {item.title}
                    </Span>
                  </Div>
                  <IconSymbol
                    type="Ionicons"
                    name="chevron-back-outline"
                    size={20}
                    color={colors.muted}
                  />
                </TouchableOpacity>

                {index < SETTINGS_ITEMS.length - 1 && <SettingsCardDivider />}
              </Fragment>
            ))}
          </SettingsCard>

          <Spacer height={20} />
          <Span
            type="subtitle"
            style={[styles.version, { color: colors.muted }]}
          >
            نسخه {process.env.EXPO_OS}_{Constants.expoConfig?.version}_
            {Constants.expoConfig?.android?.versionCode}
          </Span>
          <Spacer height={20} />
        </Div>
      </ScrollView>
    </Mother>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    direction: "rtl",
  },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 14,
    paddingVertical: 16,
    paddingHorizontal: 18,
  },
  itemContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    columnGap: 12,
  },
  itemTitle: {
    flexShrink: 1,
    fontSize: 16,
    textAlign: "right",
  },
  version: {
    alignSelf: "center",
    textAlign: "center",
  },
});
