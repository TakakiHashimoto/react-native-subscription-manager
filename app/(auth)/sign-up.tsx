import { homeHref, signInHref } from "@/lib/auth";
import { useAuth, useSignUp } from "@clerk/expo";
import { Link, useRouter, type Href } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";

export default function SignUpScreen() {
  const router = useRouter();
  const { isSignedIn } = useAuth();
  const { signUp, errors, fetchStatus } = useSignUp();

  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");

  const isLoading = fetchStatus === "fetching";

  async function finishSignUp() {
    const { error } = await signUp.finalize({
      navigate: ({ session, decorateUrl }) => {
        if (session?.currentTask) {
          console.log("Session task:", session.currentTask);
          return;
        }

        const url = decorateUrl(homeHref as string);
        router.replace((url.startsWith("http") ? homeHref : url) as Href);
      },
    });

    if (error) {
      console.log(JSON.stringify(error, null, 2));
    }
  }

  async function handleSignUp() {
    const email = emailAddress.trim().toLowerCase();

    const { error } = await signUp.password({ emailAddress: email, password });

    if (error) {
      console.log(JSON.stringify(error, null, 2));
      return;
    }

    const { error: codeError } = await signUp.verifications.sendEmailCode();

    if (codeError) {
      console.log(JSON.stringify(codeError, null, 2));
    }
  }

  async function handleVerify() {
    const { error } = await signUp.verifications.verifyEmailCode({ code });

    if (error) {
      console.log(JSON.stringify(error, null, 2));
      return;
    }

    if (signUp.status === "complete") {
      await finishSignUp();
      return;
    }

    console.log("Sign-up not complete:", signUp.status);
  }

  if (isSignedIn || signUp.status === "complete") {
    return null;
  }

  const needsEmailVerification =
    signUp.status === "missing_requirements" &&
    signUp.unverifiedFields.includes("email_address") &&
    signUp.missingFields.length === 0;

  if (needsEmailVerification) {
    return (
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1 bg-background px-6"
      >
        <View className="flex-1 justify-center">
          <Text className="mb-2 font-sans-bold text-3xl text-on-background">
            Verify your email
          </Text>

          <Text className="mb-8 font-sans-regular text-on-surface-variant">
            Enter the code sent to your email address.
          </Text>

          <TextInput
            value={code}
            onChangeText={setCode}
            placeholder="Verification code"
            keyboardType="number-pad"
            className="mb-3 rounded-2xl border border-outline bg-surface px-4 py-4 font-sans-regular text-on-surface"
            placeholderTextColor="#737686"
          />

          {errors.fields.code?.message ? (
            <Text className="mb-3 text-error">
              {errors.fields.code.message}
            </Text>
          ) : null}

          <Pressable
            onPress={handleVerify}
            disabled={isLoading || !code}
            className={`items-center rounded-2xl py-4 ${
              isLoading || !code ? "bg-outline" : "bg-primary"
            }`}
          >
            {isLoading ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text className="font-sans-bold text-on-primary">Verify</Text>
            )}
          </Pressable>

          <Pressable
            onPress={() => signUp.verifications.sendEmailCode()}
            disabled={isLoading}
            className="mt-4 items-center py-3"
          >
            <Text className="font-sans-semibold text-primary">
              Send new code
            </Text>
          </Pressable>

          <View nativeID="clerk-captcha" />
        </View>
      </KeyboardAvoidingView>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      className="flex-1 bg-background px-6"
    >
      <View className="flex-1 justify-center">
        <Text className="mb-2 font-sans-bold text-3xl text-on-background">
          Create account
        </Text>

        <Text className="mb-8 font-sans-regular text-on-surface-variant">
          Start tracking your subscriptions.
        </Text>

        <TextInput
          value={emailAddress}
          onChangeText={setEmailAddress}
          placeholder="Email"
          autoCapitalize="none"
          keyboardType="email-address"
          className="mb-3 rounded-2xl border border-outline bg-surface px-4 py-4 font-sans-regular text-on-surface"
          placeholderTextColor="#737686"
        />

        {errors.fields.emailAddress?.message ? (
          <Text className="mb-3 text-error">
            {errors.fields.emailAddress.message}
          </Text>
        ) : null}

        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="Password"
          secureTextEntry
          className="mb-3 rounded-2xl border border-outline bg-surface px-4 py-4 font-sans-regular text-on-surface"
          placeholderTextColor="#737686"
        />

        {errors.fields.password?.message ? (
          <Text className="mb-3 text-error">
            {errors.fields.password.message}
          </Text>
        ) : null}

        <Pressable
          onPress={handleSignUp}
          disabled={isLoading || !emailAddress || !password}
          className={`items-center rounded-2xl py-4 ${
            isLoading || !emailAddress || !password
              ? "bg-outline"
              : "bg-primary"
          }`}
        >
          {isLoading ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <Text className="font-sans-bold text-on-primary">Sign up</Text>
          )}
        </Pressable>

        <View className="mt-6 flex-row justify-center">
          <Text className="font-sans-regular text-on-surface-variant">
            Already have an account?{" "}
          </Text>
          <Link href={signInHref}>
            <Text className="font-sans-bold text-primary">Sign in</Text>
          </Link>
        </View>

        <View nativeID="clerk-captcha" />
      </View>
    </KeyboardAvoidingView>
  );
}
