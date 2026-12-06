import type { TextStyle, ViewStyle } from "react-native";

export const colors = {
  background: "#FFFFFF",
  surface: "#F4F5F7",
  surfaceStrong: "#E5E7EB",
  ink: "#0B0B1A",
  muted: "#6B7280",
  border: "#E5E7EB",
  accent: "#FFC629",
  accentInk: "#0B0B1A",
  pink: "#FEE1E9",
  purple: "#C9B4FF",
  glass: "rgba(255, 255, 255, 0.7)",
  overlay: "rgba(11, 11, 26, 0.48)",
  danger: "#C9343F",
  success: "#16825D",
} as const;

export const spacing = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const motion = {
  fast: 150,
  base: 250,
  slow: 400,
} as const;

export const shadows = {
  card: "0 1px 2px rgba(12, 12, 28, 0.05)",
  raised: "0 4px 12px rgba(12, 12, 28, 0.10)",
} as const;

export const type = {
  display: { fontFamily: "PlusJakartaSans-Bold", fontSize: 40, lineHeight: 44, letterSpacing: -1.5, color: colors.ink },
  title: { fontFamily: "PlusJakartaSans-Bold", fontSize: 28, lineHeight: 36, color: colors.ink },
  headline: { fontFamily: "PlusJakartaSans-SemiBold", fontSize: 17, lineHeight: 24, color: colors.ink },
  body: { fontFamily: "PlusJakartaSans-Regular", fontSize: 16, lineHeight: 24, color: colors.ink },
  subhead: { fontFamily: "PlusJakartaSans-Medium", fontSize: 14, lineHeight: 20, color: colors.muted },
  caption: { fontFamily: "PlusJakartaSans-Medium", fontSize: 12, lineHeight: 16, color: colors.muted },
} as const satisfies Record<string, TextStyle>;

export const cardStyle = {
  backgroundColor: colors.background,
  borderColor: colors.border,
  borderWidth: 1,
  borderRadius: radius.lg,
  borderCurve: "continuous",
  boxShadow: shadows.card,
} as const satisfies ViewStyle;
