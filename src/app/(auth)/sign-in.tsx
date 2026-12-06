import { useState } from "react";
import { useSignIn } from "@clerk/expo";
import { router, type Href } from "expo-router";
import { Platform, StyleSheet, View } from "react-native";
import { Button } from "@/components/button";
import {
  AuthField,
  AuthFootnote,
  AuthLink,
  AuthNotice,
  AuthScreen,
  AuthSuccess,
} from "@/components/auth-ui";
import { getClerkErrorMessage } from "@/utils/clerk-error-message";
import { isValidEmail } from "@/utils/auth-validation";
import { spacing } from "@/theme";

export default function SignInScreen() {
  const { signIn, fetchStatus } = useSignIn();
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [emailError, setEmailError] = useState("");
  const [codeError, setCodeError] = useState("");
  const [notice, setNotice] = useState("");
  const [noticeIsError, setNoticeIsError] = useState(false);
  const [codeSent, setCodeSent] = useState(false);

  const sendCode = async () => {
    const normalizedEmail = email.trim();
    if (!isValidEmail(normalizedEmail)) {
      setEmailError("Enter a valid email address.");
      return;
    }

    setEmailError("");
    setCodeError("");
    setNotice("");
    const { error } = codeSent
      ? await signIn.emailCode.sendCode()
      : await signIn.emailCode.sendCode({ emailAddress: normalizedEmail });

    if (error) {
      setNotice(getClerkErrorMessage(error));
      setNoticeIsError(true);
      return;
    }

    setCodeSent(true);
    setNotice(`We sent a sign-in code to ${normalizedEmail}.`);
    setNoticeIsError(false);
  };

  const verifyCode = async () => {
    if (code.length !== 6) {
      setCodeError("Enter the 6-digit code from your email.");
      return;
    }

    setCodeError("");
    setNotice("");
    const { error } = await signIn.emailCode.verifyCode({ code });
    if (error) {
      setCodeError(getClerkErrorMessage(error));
      return;
    }

    if (signIn.status !== "complete") {
      setNotice("Your sign-in needs another step. Please try again or contact support.");
      setNoticeIsError(true);
      return;
    }

    const { error: finalizeError } = await signIn.finalize({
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
      setNotice(getClerkErrorMessage(finalizeError));
      setNoticeIsError(true);
    }
  };

  const changeEmail = async () => {
    const { error } = await signIn.reset();
    if (error) {
      setNotice(getClerkErrorMessage(error));
      setNoticeIsError(true);
      return;
    }

    setCode("");
    setCodeSent(false);
    setNotice("");
    setNoticeIsError(false);
  };

  return (
    <AuthScreen
      title={codeSent ? "Check your email" : "Welcome back"}
      subtitle={
        codeSent
          ? "Enter the one-time code to sign in."
          : "Sign in to pick up where your next trip begins."
      }
    >
      <View style={styles.form}>
        {!codeSent && (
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
        )}

        {codeSent ? (
          <>
            <AuthField
              label="Verification code"
              value={code}
              onChangeText={(value) => {
                setCode(value.replace(/\D/g, "").slice(0, 6));
                setCodeError("");
              }}
              placeholder="6-digit code"
              icon="lock"
              error={codeError}
              keyboardType="number-pad"
              autoComplete="one-time-code"
              returnKeyType="done"
              onSubmitEditing={() => void verifyCode()}
            />
            <Button
              title="Verify and sign in"
              size="lg"
              onPress={() => void verifyCode()}
              loading={fetchStatus === "fetching"}
            />
            <Button
              title="Resend code"
              variant="secondary"
              onPress={() => void sendCode()}
              loading={fetchStatus === "fetching"}
            />
            <AuthLink
              prompt=""
              label="Use a different email"
              onPress={() => void changeEmail()}
            />
            <AuthFootnote>Enter the latest code sent to your inbox.</AuthFootnote>
          </>
        ) : (
          <Button
            title="Send sign-in code"
            size="lg"
            onPress={() => void sendCode()}
            loading={fetchStatus === "fetching"}
          />
        )}

        {notice ? (
          noticeIsError ? (
            <AuthNotice>{notice}</AuthNotice>
          ) : (
            <AuthSuccess>{notice}</AuthSuccess>
          )
        ) : null}
        <AuthLink
          prompt="New to Roam?"
          label="Create account"
          onPress={() => router.push("/auth")}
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
