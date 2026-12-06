import { useClerk, useUser } from "@clerk/expo";
import { router } from "expo-router";
import { useState } from "react";
import { Image } from "expo-image";
import { SymbolView } from "expo-symbols";
import { Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ThemedText } from "@/components/themed-text";
import { colors, radius, spacing } from "@/theme";

export default function ProfileScreen() {
  const { user } = useUser();
  const { signOut } = useClerk();
  const [signOutError, setSignOutError] = useState("");

  const signOutUser = async () => {
    setSignOutError("");
    try {
      await signOut();
      router.replace("/");
    } catch (error) {
      setSignOutError(
        error instanceof Error ? error.message : "Sign out failed. Please try again.",
      );
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <View style={styles.content}>
        <ThemedText variant="title">Profile</ThemedText>
        <View style={styles.identity}>
          {user?.imageUrl ? (
            <Image
              source={{ uri: user.imageUrl }}
              contentFit="cover"
              accessibilityLabel="Profile photo"
              style={styles.avatar}
            />
          ) : (
            <View style={[styles.avatar, styles.avatarFallback]}>
              <ThemedText variant="title" style={styles.avatarInitial}>
                {user?.firstName?.[0]?.toUpperCase() ?? "R"}
              </ThemedText>
            </View>
          )}
          <ThemedText variant="headline">
            {user?.fullName ?? user?.firstName ?? "Roam traveler"}
          </ThemedText>
          {user?.primaryEmailAddress?.emailAddress ? (
            <ThemedText variant="subhead">
              {user.primaryEmailAddress.emailAddress}
            </ThemedText>
          ) : null}
        </View>

        {signOutError ? (
          <ThemedText
            accessibilityRole="alert"
            variant="caption"
            style={styles.error}
          >
            {signOutError}
          </ThemedText>
        ) : null}

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Sign out"
          onPress={() => void signOutUser()}
          style={({ pressed }) => [
            styles.signOutButton,
            pressed && styles.pressed,
          ]}
        >
          <SymbolView
            name={{
              ios: "rectangle.portrait.and.arrow.right",
              android: "logout",
              web: "logout",
            }}
            size={20}
            tintColor={colors.ink}
          />
          <ThemedText variant="headline">Sign out</ThemedText>
        </Pressable>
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
    padding: spacing[6],
    gap: spacing[5],
  },
  identity: {
    alignItems: "center",
    gap: spacing[2],
    marginTop: spacing[8],
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: radius.full,
    overflow: "hidden",
  },
  avatarFallback: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.accent,
  },
  avatarInitial: {
    color: colors.ink,
  },
  error: {
    color: colors.danger,
    textAlign: "center",
  },
  signOutButton: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing[2],
    paddingHorizontal: spacing[6],
    borderRadius: radius.full,
    backgroundColor: colors.surface,
  },
  pressed: {
    opacity: 0.72,
  },
});
