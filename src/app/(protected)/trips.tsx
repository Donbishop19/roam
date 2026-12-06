import { SymbolView } from "expo-symbols";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ThemedText } from "@/components/themed-text";
import { colors, radius, spacing } from "@/theme";

export default function TripsScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <View style={styles.content}>
        <ThemedText variant="title">Your trips</ThemedText>
        <View style={styles.emptyIcon}>
          <SymbolView
            name={{ ios: "calendar", android: "calendar_month", web: "calendar_month" }}
            size={32}
            tintColor={colors.ink}
          />
        </View>
        <ThemedText variant="headline" style={styles.emptyTitle}>
          Your next trip starts here
        </ThemedText>
        <ThemedText variant="subhead" style={styles.emptyCopy}>
          Stays you book will show up here.
        </ThemedText>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing[6],
    gap: spacing[4],
  },
  emptyIcon: {
    width: 72,
    height: 72,
    borderRadius: radius.full,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.surface,
  },
  emptyTitle: {
    textAlign: "center",
  },
  emptyCopy: {
    textAlign: "center",
  },
});
