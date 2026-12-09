import {
  Div,
  IconSymbol,
  Mother,
  Spacer,
  Span,
} from "@/components/Elements";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import Constants from "expo-constants";
import { router, type Href } from "expo-router";
import { Fragment, type ComponentProps } from "react";
import { ScrollView, StyleSheet, TouchableOpacity } from "react-native";

type IoniconsName = Extract<
  ComponentProps<typeof IconSymbol>,
  { type: "Ionicons" }
>["name"];

type SettingsItem = {
  title: string;
  route: Href;
  icon: IoniconsName;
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
    title: "حریم خصوصی",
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

          <Div style={styles.pageHeader}>
            <Span type="title" style={styles.pageTitle}>
              تنظیمات
            </Span>
            <IconSymbol
              type="Ionicons"
              name="settings-outline"
              size={26}
              color={colors.tint}
            />
          </Div>

          <Spacer height={24} />

          <Div
            style={[
              styles.motherCard,
              { backgroundColor: colors.card, borderColor: colors.divider },
            ]}
          >
            {SETTINGS_ITEMS.map((item, index) => (
              <Fragment key={String(item.route)}>
                <TouchableOpacity
                  accessibilityRole="button"
                  activeOpacity={0.7}
                  onPress={() => router.navigate(item.route)}
                  style={styles.listItem}
                >
                  <Div style={styles.itemContent}>
                    <Div
                      style={[
                        styles.itemIconContainer,
                        { backgroundColor: colors.infoBackground },
                      ]}
                    >
                      <IconSymbol
                        type="Ionicons"
                        name={item.icon}
                        size={20}
                        color={colors.tint}
                      />
                    </Div>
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

                {index < SETTINGS_ITEMS.length - 1 && (
                  <Div
                    style={[
                      styles.separator,
                      { backgroundColor: colors.divider },
                    ]}
                  />
                )}
              </Fragment>
            ))}
          </Div>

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
  pageHeader: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 10,
  },
  pageTitle: {
    fontSize: 24,
    textAlign: "right",
  },
  motherCard: {
    width: "100%",
    borderRadius: 20,
    borderWidth: 1,
    overflow: "hidden",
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
  itemIconContainer: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  itemTitle: {
    flexShrink: 1,
    fontSize: 16,
    textAlign: "right",
  },
  separator: {
    height: 1,
    marginHorizontal: 18,
  },
  version: {
    alignSelf: "center",
    textAlign: "center",
  },
});
