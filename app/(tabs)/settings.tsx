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
import { router } from "expo-router";
import { ScrollView, StyleSheet, TouchableOpacity } from "react-native";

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
            <IconSymbol
              type="Ionicons"
              name="settings-outline"
              size={26}
              color={colors.tint}
            />
            <Span type="title" style={styles.pageTitle}>
              تنظیمات
            </Span>
          </Div>

          <Spacer height={30} />

          {/* Appearance: theme and category display order */}
          <TouchableOpacity
            accessibilityRole="button"
            onPress={() => router.navigate("/appearance")}
            style={[
              styles.card,
              styles.navigationCard,
              { backgroundColor: colors.card, borderColor: colors.divider },
            ]}
          >
            <IconSymbol
              type="Ionicons"
              name="color-palette-outline"
              size={22}
              color={colors.tint}
            />
            <Span type="defaultSemiBold" style={styles.cardTitle}>
              ظاهر برنامه
            </Span>
            <IconSymbol
              type="Ionicons"
              name="chevron-back-outline"
              size={20}
              color={colors.muted}
            />
          </TouchableOpacity>

          <Spacer height={20} />

          {/* Categories: spending categories, income reasons, destinations */}
          <TouchableOpacity
            accessibilityRole="button"
            onPress={() => router.navigate("/categories")}
            style={[
              styles.card,
              styles.navigationCard,
              { backgroundColor: colors.card, borderColor: colors.divider },
            ]}
          >
            <IconSymbol
              type="Ionicons"
              name="pricetags-outline"
              size={22}
              color={colors.tint}
            />
            <Span type="defaultSemiBold" style={styles.cardTitle}>
              دسته‌بندی‌ها
            </Span>
            <IconSymbol
              type="Ionicons"
              name="chevron-back-outline"
              size={20}
              color={colors.muted}
            />
          </TouchableOpacity>

          <Spacer height={20} />

          {/* Reminders: view and manage loan reminders */}
          <TouchableOpacity
            accessibilityRole="button"
            onPress={() => router.navigate("/reminders")}
            style={[
              styles.card,
              styles.navigationCard,
              { backgroundColor: colors.card, borderColor: colors.divider },
            ]}
          >
            <IconSymbol
              type="Ionicons"
              name="notifications-outline"
              size={22}
              color={colors.tint}
            />
            <Span type="defaultSemiBold" style={styles.cardTitle}>
              یادآورها
            </Span>
            <IconSymbol
              type="Ionicons"
              name="chevron-back-outline"
              size={20}
              color={colors.muted}
            />
          </TouchableOpacity>

          <Spacer height={20} />

          {/* Data: export, import, wipe */}
          <TouchableOpacity
            accessibilityRole="button"
            onPress={() => router.navigate("/data")}
            style={[
              styles.card,
              styles.navigationCard,
              { backgroundColor: colors.card, borderColor: colors.divider },
            ]}
          >
            <IconSymbol
              type="Ionicons"
              name="file-tray-full-outline"
              size={22}
              color={colors.tint}
            />
            <Span type="defaultSemiBold" style={styles.cardTitle}>
              داده‌ها و پشتیبان
            </Span>
            <IconSymbol
              type="Ionicons"
              name="chevron-back-outline"
              size={20}
              color={colors.muted}
            />
          </TouchableOpacity>

          <Spacer height={20} />

          <TouchableOpacity
            accessibilityRole="button"
            onPress={() => router.navigate("/help")}
            style={[
              styles.card,
              styles.navigationCard,
              { backgroundColor: colors.card, borderColor: colors.divider },
            ]}
          >
            <IconSymbol
              type="Ionicons"
              name="book-outline"
              size={22}
              color={colors.tint}
            />
            <Span type="defaultSemiBold" style={styles.cardTitle}>
              راهنما
            </Span>
            <IconSymbol
              type="Ionicons"
              name="chevron-back-outline"
              size={20}
              color={colors.muted}
            />
          </TouchableOpacity>

          <Spacer height={20} />

          <TouchableOpacity
            accessibilityRole="button"
            onPress={() => router.navigate("/privacy")}
            style={[
              styles.card,
              styles.navigationCard,
              { backgroundColor: colors.card, borderColor: colors.divider },
            ]}
          >
            <IconSymbol
              type="Ionicons"
              name="shield-checkmark-outline"
              size={22}
              color={colors.tint}
            />
            <Span type="defaultSemiBold" style={styles.cardTitle}>
              حریم خصوصی
            </Span>
            <IconSymbol
              type="Ionicons"
              name="chevron-back-outline"
              size={20}
              color={colors.muted}
            />
          </TouchableOpacity>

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
    alignSelf: "stretch",
    textAlign: "right",
  },
  card: {
    width: "100%",
    borderRadius: 20,
    borderWidth: 1,
    padding: 20,
  },
  navigationCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    columnGap: 12,
  },
  cardTitle: {
    fontSize: 18,
  },
  version: {
    alignSelf: "center",
    textAlign: "center",
  },
});
