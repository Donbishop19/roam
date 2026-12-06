import { useState } from "react";
import { useSignUp } from "@clerk/expo";
import { Redirect, router, type Href } from "expo-router";
import { Platform, StyleSheet, View } from "react-native";
import { Button } from "@/components/button";
import {
  AuthField,
  AuthFootnote,
  AuthLink,
  AuthScreen,
} from "@/components/auth-ui";
import { getClerkErrorMessage } from "@/utils/clerk-error-message";
import { spacing } from "@/theme";

export default function VerificationScreen() {
  const { signUp, fetchStatus } = useSignUp();
  const [code, setCode] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const email = signUp.emailAddress;

  if (!email) {
    return <Redirect href="/auth" />;
  }

  const verify = async () => {
    if (code.length !== 6) {
      setErrorMessage("Enter the 6-digit code from your email.");
      return;
    }

    setErrorMessage("");
    const { error } = await signUp.verifications.verifyEmailCode({ code });
    if (error) {
      setErrorMessage(getClerkErrorMessage(error));
      return;
    }

    if (signUp.status !== "complete") {
      setErrorMessage("Email verified, but your account is not ready yet. Please try again.");
      return;
    }

    const { error: finalizeError } = await signUp.finalize({
      navigate: ({ decorateUrl }) => {
        const url = decorateUrl("/home");
        if (Platform.OS === "web" && url.startsWith("http")) {
          window.location.href = url;
          return;
        }
        router.replace(url as Href);
      },
    });

    if (finalizeError) {
      setErrorMessage(getClerkErrorMessage(finalizeError));
    }
  };

  const resendCode = async () => {
    setErrorMessage("");
    const { error } = await signUp.verifications.sendEmailCode();
    if (error) {
      setErrorMessage(getClerkErrorMessage(error));
    }
  };

  const changeEmail = async () => {
    const { error } = await signUp.reset();
    if (error) {
      setErrorMessage(getClerkErrorMessage(error));
      return;
    }
    router.replace("/auth");
  };

  return (
    <AuthScreen
      title="Verify your email"
      subtitle={`Enter the verification code sent to ${email}.`}
    >
      <View style={styles.form}>
        <AuthField
          label="Verification code"
          value={code}
          onChangeText={(value) => {
            setCode(value.replace(/\D/g, "").slice(0, 6));
            setErrorMessage("");
          }}
          placeholder="6-digit code"
          icon="lock"
          error={errorMessage}
          keyboardType="number-pad"
          autoComplete="one-time-code"
          returnKeyType="done"
          onSubmitEditing={() => void verify()}
        />
        <Button
          title="Verify email"
          size="lg"
          onPress={() => void verify()}
          loading={fetchStatus === "fetching"}
        />
        <Button
          title="Resend code"
          variant="secondary"
          onPress={() => void resendCode()}
          loading={fetchStatus === "fetching"}
        />
        <AuthLink
          prompt=""
          label="Use a different email"
          onPress={() => void changeEmail()}
        />
        <AuthFootnote>Enter the latest code sent to your inbox.</AuthFootnote>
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
