import { useState } from "react";
import { Image } from "expo-image";
import { SymbolView } from "expo-symbols";
import { StyleSheet, View } from "react-native";
import { colors } from "@/theme";

export function StayPhoto({
  imageUrl,
  accessibilityLabel,
}: {
  imageUrl: string;
  accessibilityLabel: string;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  if (imageFailed) {
    return (
      <View style={[StyleSheet.absoluteFill, styles.fallback]}>
        <SymbolView
          name={{ ios: "house.fill", android: "home", web: "home" }}
          size={42}
          tintColor={colors.surface}
        />
      </View>
    );
  }

  return (
    <Image
      source={imageUrl}
      contentFit="cover"
      accessibilityLabel={accessibilityLabel}
      onError={() => setImageFailed(true)}
      style={StyleSheet.absoluteFill}
      transition={250}
    />
  );
}

const styles = StyleSheet.create({
  fallback: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.muted,
  },
});
