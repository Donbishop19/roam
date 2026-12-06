import { View, type StyleProp, type ViewStyle } from "react-native";
import type { PropsWithChildren } from "react";
import { cardStyle, spacing } from "@/theme";

export function Card({
  children,
  style,
}: PropsWithChildren<{ style?: StyleProp<ViewStyle> }>) {
  return (
    <View
      style={[
        cardStyle,
        { padding: spacing[6], gap: spacing[4] },
        style,
      ]}
    >
      {children}
    </View>
  );
}
