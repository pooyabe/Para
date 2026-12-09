import { Div, IconSymbol, Span } from "@/components/Elements";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import type { ComponentProps, ReactNode } from "react";
import { StyleSheet, type StyleProp, type ViewStyle } from "react-native";

export type SettingsIoniconsName = Extract<
  ComponentProps<typeof IconSymbol>,
  { type: "Ionicons" }
>["name"];

type SettingsPageHeaderProps = {
  icon: SettingsIoniconsName;
  title: string;
  subtitle?: string;
};

/**
 * Shared RTL page header for the Settings screen and its sub-pages.
 */
export function SettingsPageHeader({
  icon,
  title,
  subtitle,
}: SettingsPageHeaderProps) {
  const colors = Colors[useColorScheme()];

  return (
    <Div style={styles.headerWrapper}>
      <Div style={styles.pageHeader}>
        <IconSymbol type="Ionicons" name={icon} size={26} color={colors.tint} />
        <Span type="title" style={styles.pageTitle}>
          {title}
        </Span>
      </Div>
      {subtitle ? (
        <Span style={[styles.subtitle, { color: colors.muted }]}>
          {subtitle}
        </Span>
      ) : null}
    </Div>
  );
}

type SettingsCardProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};

/**
 * Framed container card that groups sections or list rows into a single surface.
 */
export function SettingsCard({ children, style }: SettingsCardProps) {
  const colors = Colors[useColorScheme()];

  return (
    <Div
      style={[
        styles.motherCard,
        { backgroundColor: colors.card, borderColor: colors.divider },
        style,
      ]}
    >
      {children}
    </Div>
  );
}

/**
 * Horizontal divider separating rows or sections inside a SettingsCard.
 */
export function SettingsCardDivider({ inset = 18 }: { inset?: number }) {
  const colors = Colors[useColorScheme()];

  return (
    <Div
      style={[
        styles.separator,
        { backgroundColor: colors.divider, marginHorizontal: inset },
      ]}
    />
  );
}

type SettingsIconBadgeProps = {
  icon: SettingsIoniconsName;
  size?: number;
  color?: string;
  backgroundColor?: string;
};

/**
 * Rounded tinted icon container used at the leading edge of Settings rows and sections.
 */
export function SettingsIconBadge({
  icon,
  size = 20,
  color,
  backgroundColor,
}: SettingsIconBadgeProps) {
  const colors = Colors[useColorScheme()];

  return (
    <Div
      style={[
        styles.iconBadge,
        { backgroundColor: backgroundColor ?? colors.infoBackground },
      ]}
    >
      <IconSymbol
        type="Ionicons"
        name={icon}
        size={size}
        color={color ?? colors.tint}
      />
    </Div>
  );
}

const styles = StyleSheet.create({
  headerWrapper: {
    rowGap: 8,
  },
  pageHeader: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 10,
  },
  pageTitle: {
    fontSize: 24,
    flexShrink: 1,
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 22,
    textAlign: "justify",
  },
  motherCard: {
    width: "100%",
    borderRadius: 20,
    borderWidth: 1,
    overflow: "hidden",
  },
  separator: {
    height: 1,
  },
  iconBadge: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
});
