import { type ReactNode } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
  type KeyboardTypeOptions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SymbolView } from "expo-symbols";
import { router } from "expo-router";
import { ThemedText } from "@/components/themed-text";
import { Wordmark } from "@/components/wordmark";
import { colors, radius, spacing, type } from "@/theme";

export function AuthScreen({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right", "bottom"]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
      >
        <View style={styles.container}>
          <View style={styles.header}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Go back"
              onPress={() => router.back()}
              style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
            >
              <SymbolView
                name={{ ios: "chevron.left", android: "arrow_back", web: "arrow_back" }}
                size={22}
                tintColor={colors.ink}
              />
            </Pressable>
            <Wordmark />
            <View style={styles.headerSpacer} />
          </View>

          <View style={styles.content}>
            <ThemedText variant="title" style={styles.title}>
              {title}
            </ThemedText>
            <ThemedText variant="body" style={styles.subtitle}>
              {subtitle}
            </ThemedText>
            {children}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export function AuthSuccess({ children }: { children: ReactNode }) {
  return (
    <ThemedText accessibilityRole="alert" variant="caption" style={styles.success}>
      {children}
    </ThemedText>
  );
}

export function AuthField({
  label,
  value,
  onChangeText,
  placeholder,
  icon,
  error,
  keyboardType = "default",
  autoCapitalize = "none",
  autoComplete,
  onSubmitEditing,
  returnKeyType = "next",
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  icon: "person" | "envelope" | "lock";
  error?: string;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  autoComplete?: "name" | "email" | "one-time-code";
  onSubmitEditing?: () => void;
  returnKeyType?: "next" | "done" | "go";
}) {
  return (
    <View style={styles.field}>
      <View style={[styles.inputShell, error && styles.inputError]}>
        <FieldIcon icon={icon} />
        <View style={styles.inputContent}>
          <ThemedText variant="headline" style={styles.label}>
            {label}
          </ThemedText>
          <TextInput
            accessibilityLabel={label}
            autoCapitalize={autoCapitalize}
            autoComplete={autoComplete}
            autoCorrect={false}
            keyboardType={keyboardType}
            onChangeText={onChangeText}
            onSubmitEditing={onSubmitEditing}
            placeholder={placeholder}
            placeholderTextColor={colors.muted}
            returnKeyType={returnKeyType}
            style={styles.input}
            underlineColorAndroid="transparent"
            value={value}
          />
        </View>
      </View>
      {error ? (
        <ThemedText accessibilityRole="alert" variant="caption" style={styles.error}>
          {error}
        </ThemedText>
      ) : null}
    </View>
  );
}

function FieldIcon({ icon }: { icon: "person" | "envelope" | "lock" }) {
  const names = {
    person: { ios: "person", android: "person", web: "person" },
    envelope: { ios: "envelope", android: "mail", web: "mail" },
    lock: { ios: "lock", android: "lock", web: "lock" },
  } as const;

  return (
    <SymbolView
      name={names[icon]}
      size={24}
      tintColor={colors.ink}
      style={styles.fieldIcon}
    />
  );
}

export function AuthLink({
  prompt,
  label,
  onPress,
}: {
  prompt: string;
  label: string;
  onPress: () => void;
}) {
  return (
    <View style={styles.linkRow}>
      <ThemedText variant="subhead">{prompt} </ThemedText>
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        style={({ pressed }) => pressed && styles.pressed}
      >
        <ThemedText variant="subhead" style={styles.linkLabel}>
          {label}
        </ThemedText>
      </Pressable>
    </View>
  );
}

export function AuthNotice({ children }: { children: ReactNode }) {
  return (
    <ThemedText accessibilityRole="alert" variant="caption" style={styles.notice}>
      {children}
    </ThemedText>
  );
}

export function AuthFootnote({ children }: { children: ReactNode }) {
  return (
    <ThemedText variant="caption" style={styles.footnote}>
      {children}
    </ThemedText>
  );
}

export function AuthDivider() {
  return (
    <View style={styles.dividerRow}>
      <View style={styles.divider} />
      <ThemedText variant="caption">or continue with</ThemedText>
      <View style={styles.divider} />
    </View>
  );
}

export function SocialButton({
  provider,
  onPress,
}: {
  provider: "Google" | "Apple";
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Continue with ${provider}`}
      onPress={onPress}
      style={({ pressed }) => [styles.socialButton, pressed && styles.pressed]}
    >
      {provider === "Google" ? (
        <ThemedText variant="headline" style={styles.googleMark}>
          G
        </ThemedText>
      ) : null}
      <ThemedText variant="headline">Continue with {provider}</ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
    paddingBottom: spacing[6],
  },
  header: {
    height: 76,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing[5],
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.surface,
  },
  headerSpacer: {
    width: 44,
  },
  content: {
    paddingHorizontal: spacing[6],
    paddingTop: spacing[8],
  },
  title: {
    fontSize: 32,
    lineHeight: 40,
  },
  subtitle: {
    marginTop: spacing[2],
    color: colors.muted,
  },
  field: {
    gap: spacing[2],
  },
  label: {
    color: colors.ink,
  },
  inputShell: {
    minHeight: 76,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: radius.md,
    borderCurve: "continuous",
    backgroundColor: colors.surface,
    paddingHorizontal: spacing[3],
    gap: spacing[4],
  },
  inputError: {
    borderWidth: 1,
    borderColor: colors.danger,
  },
  input: {
    flex: 1,
    minHeight: 24,
    paddingVertical: 0,
    ...type.body,
    color: colors.muted,
  },
  inputContent: {
    flex: 1,
    minWidth: 0,
    gap: spacing[1],
    paddingVertical: spacing[2],
  },
  fieldIcon: {
    width: 28,
  },
  visibilityButton: {
    width: 36,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  error: {
    color: colors.danger,
  },
  notice: {
    textAlign: "center",
    color: colors.danger,
  },
  success: {
    textAlign: "center",
    color: colors.success,
  },
  footnote: {
    textAlign: "center",
    color: colors.muted,
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  socialButton: {
    minHeight: 56,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing[3],
  },
  googleMark: {
    color: "#4285F4",
  },
  linkRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
  },
  linkLabel: {
    color: colors.ink,
    textDecorationLine: "underline",
  },
  pressed: {
    opacity: 0.72,
  },
});
