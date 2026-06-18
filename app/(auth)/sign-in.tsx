import { homeHref, signUpHref } from "@/lib/auth";
import { useSignIn } from "@clerk/expo";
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

export default function SignInScreen() {
  const router = useRouter();
  const { signIn, errors, fetchStatus } = useSignIn();

  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");

  const isLoading = fetchStatus === "fetching";

  async function finishSignIn() {
    const { error } = await signIn.finalize({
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

  async function handleSignIn() {
    const email = emailAddress.trim().toLowerCase();

    const { error } = await signIn.password({ emailAddress: email, password });

    if (error) {
      console.log(JSON.stringify(error, null, 2));
      return;
    }

    if (signIn.status === "complete") {
      await finishSignIn();
      return;
    }

    if (signIn.status === "needs_client_trust") {
      const emailCodeFactor = signIn.supportedSecondFactors.find(
        (factor) => factor.strategy === "email_code",
      );

      if (emailCodeFactor) {
        const { error: codeError } = await signIn.mfa.sendEmailCode();
        if (codeError) {
          console.log(JSON.stringify(codeError, null, 2));
        }
      }

      return;
    }

    if (signIn.status === "needs_second_factor") {
      console.log("MFA required:", signIn.supportedSecondFactors);
      return;
    }

    console.log("Sign-in not complete:", signIn.status);
  }

  async function handleVerify() {
    const { error } = await signIn.mfa.verifyEmailCode({ code });

    if (error) {
      console.log(JSON.stringify(error, null, 2));
      return;
    }

    if (signIn.status === "complete") {
      await finishSignIn();
      return;
    }

    console.log("Sign-in not complete:", signIn.status);
  }

  if (signIn.status === "needs_client_trust") {
    return (
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1 bg-background px-6"
      >
        <View className="flex-1 justify-center">
          <Text className="mb-2 font-sans-bold text-3xl text-on-background">
            Verify sign in
          </Text>

          <Text className="mb-8 font-sans-regular text-on-surface-variant">
            Enter the verification code sent to your email.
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
            onPress={() => signIn.mfa.sendEmailCode()}
            disabled={isLoading}
            className="mt-4 items-center py-3"
          >
            <Text className="font-sans-semibold text-primary">
              Send new code
            </Text>
          </Pressable>

          <Pressable
            onPress={() => signIn.reset()}
            disabled={isLoading}
            className="items-center py-3"
          >
            <Text className="font-sans-semibold text-on-surface-variant">
              Start over
            </Text>
          </Pressable>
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
          Welcome back
        </Text>

        <Text className="mb-8 font-sans-regular text-on-surface-variant">
          Sign in to manage your subscriptions.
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

        {errors.fields.identifier?.message ? (
          <Text className="mb-3 text-error">
            {errors.fields.identifier.message}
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
          onPress={handleSignIn}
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
            <Text className="font-sans-bold text-on-primary">Sign in</Text>
          )}
        </Pressable>

        <View className="mt-6 flex-row justify-center">
          <Text className="font-sans-regular text-on-surface-variant">
            Don&apos;t have an account?{" "}
          </Text>
          <Link href={signUpHref}>
            <Text className="font-sans-bold text-primary">Sign up</Text>
          </Link>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
