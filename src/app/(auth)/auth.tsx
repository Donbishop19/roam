import { useState } from "react";
import { useSignUp } from "@clerk/expo";
import { router } from "expo-router";
import { StyleSheet, View } from "react-native";
import { Button } from "@/components/button";
import {
  AuthField,
  AuthFootnote,
  AuthLink,
  AuthNotice,
  AuthScreen,
} from "@/components/auth-ui";
import { getClerkErrorMessage } from "@/utils/clerk-error-message";
import { isValidEmail } from "@/utils/auth-validation";
import { spacing } from "@/theme";

export default function SignUpScreen() {
  const { signUp, fetchStatus } = useSignUp();
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [notice, setNotice] = useState("");

  const submit = async () => {
    const normalizedEmail = email.trim();
    if (!isValidEmail(normalizedEmail)) {
      setEmailError("Enter a valid email address.");
      return;
    }

    setEmailError("");
    setNotice("");

    const hasMatchingAttempt =
      signUp.status === "missing_requirements" &&
      signUp.unverifiedFields.includes("email_address") &&
      signUp.emailAddress?.toLowerCase() === normalizedEmail.toLowerCase();

    if (!hasMatchingAttempt) {
      if (signUp.emailAddress) {
        const { error: resetError } = await signUp.reset();
        if (resetError) {
          setNotice(getClerkErrorMessage(resetError));
          return;
        }
      }

      const { error } = await signUp.create({
        emailAddress: normalizedEmail,
      });
      if (error) {
        setNotice(getClerkErrorMessage(error));
        return;
      }
    }

    const { error } = await signUp.verifications.sendEmailCode();
    if (error) {
      setNotice(getClerkErrorMessage(error));
      return;
    }

    router.push("/verification");
  };

  return (
    <AuthScreen
      title="Create your account"
      subtitle="Sign up to start planning your next great stay."
    >
      <View style={styles.form}>
        <View nativeID="clerk-captcha" />
        <AuthField
          label="Email address"
          value={email}
          onChangeText={(value) => {
            setEmail(value);
            setEmailError("");
          }}
          placeholder="you@example.com"
          icon="envelope"
          error={emailError}
          keyboardType="email-address"
          autoComplete="email"
        />
        {notice ? <AuthNotice>{notice}</AuthNotice> : null}
        <Button
          title="Create account"
          size="lg"
          onPress={() => void submit()}
          loading={fetchStatus === "fetching"}
        />
        <AuthFootnote>
          We&apos;ll email you a code to verify your address.
        </AuthFootnote>
        <AuthLink
          prompt="Already have an account?"
          label="Sign in"
          onPress={() => router.push("/sign-in")}
        />
      </View>
    </AuthScreen>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: spacing[4],
    marginTop: spacing[8],
  },
});
