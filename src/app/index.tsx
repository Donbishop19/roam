import { Image } from "expo-image";
import { SymbolView } from "expo-symbols";
import { Redirect, router } from "expo-router";
import { useAuth } from "@clerk/expo";
import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { ThemedText } from "@/components/themed-text";
import { Wordmark } from "@/components/wordmark";
import { colors, radius, spacing } from "@/theme";

const heroImage =
  "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1600&q=88";

export default function OnboardingScreen() {
  const { isLoaded, isSignedIn } = useAuth();
  const insets = useSafeAreaInsets();
  const [imageFailed, setImageFailed] = useState(false);

  if (!isLoaded) {
    return null;
  }
  if (isSignedIn) {
    return <Redirect href="/home" />;
  }

  const openAuth = () => router.push("/auth");

  return (
    <View style={styles.screen}>
      <View style={styles.hero}>
        {!imageFailed ? (
          <Image
            source={heroImage}
            contentFit="cover"
            contentPosition="center"
            accessibilityLabel="A cabin overlooking a mountain lake"
            onError={() => setImageFailed(true)}
            style={StyleSheet.absoluteFill}
            transition={250}
          />
        ) : (
          <View style={styles.imageFallback}>
            <SymbolView
              name={{ ios: "house.fill", android: "home", web: "home" }}
              size={56}
              tintColor={colors.surface}
            />
          </View>
        )}
        <View style={styles.heroShade} />
      </View>

      <SafeAreaView style={styles.overlay} edges={["top", "left", "right"]}>
        <View style={styles.topRow}>
          <View style={styles.wordmark}>
            <Wordmark />
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Skip onboarding"
            onPress={openAuth}
            style={({ pressed }) => [
              styles.skipButton,
              pressed && styles.pressed,
            ]}
          >
            <ThemedText variant="headline">Skip</ThemedText>
          </Pressable>
        </View>
      </SafeAreaView>

      <View style={[styles.locationChip, { bottom: 365 + insets.bottom }]}>
        <SymbolView
          name={{ ios: "location.fill", android: "location_on", web: "location_on" }}
          size={18}
          tintColor="#FFFFFF"
        />
        <ThemedText variant="headline" style={styles.locationText}>
          Whistler, BC
        </ThemedText>
      </View>

      <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, spacing[6]) }]}>
        <View style={styles.accent} />
        <ThemedText variant="title" style={styles.title}>
          Find a stay that{"\n"}fits your story
        </ThemedText>
        <ThemedText variant="body" style={styles.copy}>
          From mountain cabins to oceanfront villas, roam helps you find unforgettable stays for every kind of trip.
        </ThemedText>

        <View style={styles.actions}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Get started"
            onPress={openAuth}
            style={({ pressed }) => [
              styles.primaryButton,
              pressed && styles.pressed,
            ]}
          >
            <ThemedText variant="headline" style={styles.primaryLabel}>
              Get started
            </ThemedText>
            <SymbolView
              name={{ ios: "arrow.right", android: "arrow_forward", web: "arrow_forward" }}
              size={25}
              tintColor={colors.ink}
            />
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Continue with Google"
            onPress={openAuth}
            style={({ pressed }) => [
              styles.secondaryButton,
              pressed && styles.pressed,
            ]}
          >
            <ThemedText variant="title" style={styles.googleMark}>
              G
            </ThemedText>
            <ThemedText variant="headline" style={styles.secondaryLabel}>
              Continue with Google
            </ThemedText>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.ink,
  },
  hero: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "68%",
  },
  heroShade: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(11, 11, 26, 0.05)",
  },
  imageFallback: {
    ...StyleSheet.absoluteFill,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.muted,
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
  },
  topRow: {
    height: 86,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing[6],
  },
  wordmark: {
    marginTop: 4,
  },
  skipButton: {
    minWidth: 64,
    height: 44,
    borderRadius: radius.full,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255, 255, 255, 0.94)",
  },
  locationChip: {
    position: "absolute",
    left: spacing[6],
    height: 44,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2],
    paddingHorizontal: spacing[4],
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
    backgroundColor: "rgba(11, 11, 26, 0.72)",
  },
  locationText: {
    color: "#FFFFFF",
  },
  sheet: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    minHeight: "37%",
    paddingHorizontal: spacing[6],
    paddingTop: spacing[6],
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
    backgroundColor: colors.background,
  },
  accent: {
    width: 48,
    height: 8,
    borderRadius: radius.full,
    marginBottom: spacing[4],
    backgroundColor: colors.purple,
  },
  title: {
    fontSize: 34,
    lineHeight: 38,
  },
  copy: {
    marginTop: spacing[3],
    color: colors.muted,
  },
  actions: {
    gap: spacing[3],
    marginTop: spacing[4],
  },
  primaryButton: {
    height: 56,
    borderRadius: radius.full,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.accent,
  },
  primaryLabel: {
    position: "absolute",
  },
  secondaryButton: {
    height: 56,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing[3],
    backgroundColor: colors.background,
  },
  googleMark: {
    color: "#4285F4",
  },
  secondaryLabel: {
    color: colors.ink,
  },
  pressed: {
    opacity: 0.72,
  },
});
