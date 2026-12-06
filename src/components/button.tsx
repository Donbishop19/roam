import {
  ActivityIndicator,
  Pressable,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { ThemedText } from "./themed-text";
import { colors, radius, spacing } from "@/theme";

const variants = {
  primary: { backgroundColor: colors.accent, color: colors.accentInk },
  secondary: { backgroundColor: colors.surface, color: colors.ink },
  ghost: { backgroundColor: "transparent", color: colors.ink },
} as const;

const sizes = {
  sm: { height: 40, paddingHorizontal: spacing[4] },
  md: { height: 48, paddingHorizontal: spacing[6] },
  lg: { height: 56, paddingHorizontal: spacing[8] },
} as const;

export function Button({
  title,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  style,
  onPress,
}: {
  title: string;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
}) {
  const unavailable = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: unavailable, busy: loading }}
      disabled={unavailable}
      onPress={onPress}
      style={({ pressed }) => [
        {
          borderRadius: radius.full,
          borderCurve: "continuous",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "row",
          backgroundColor: variants[variant].backgroundColor,
          opacity: disabled ? 0.4 : pressed ? 0.72 : 1,
          ...sizes[size],
        },
        variant === "secondary" && {
          borderWidth: 1,
          borderColor: colors.border,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={variants[variant].color} />
      ) : (
        <ThemedText variant="headline" style={{ color: variants[variant].color }}>
          {title}
        </ThemedText>
      )}
    </Pressable>
  );
}
