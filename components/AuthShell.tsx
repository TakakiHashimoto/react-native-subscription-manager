import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import type { Href } from "expo-router";
import type { ReactNode } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type AuthShellProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
  footerPrompt: string;
  footerAction: string;
  footerHref: Href;
};

type AuthInputProps = {
  label?: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  error?: string;
  secureTextEntry?: boolean;
  autoComplete?: "email" | "password" | "new-password" | "one-time-code" | "name";
  keyboardType?: "default" | "email-address" | "number-pad";
  rightAction?: ReactNode;
};

type AuthButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: "primary" | "secondary";
};

export function AuthShell({
  title,
  subtitle,
  children,
  footerPrompt,
  footerAction,
  footerHref,
}: AuthShellProps) {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="h-16 w-full items-center justify-center px-container-margin">
        <View className="flex-row items-center gap-2">
          <Ionicons name="wallet-outline" size={22} color="#004ac6" />
          <Text className="text-headline-md font-sans-bold text-primary">
            SubTracker
          </Text>
        </View>
      </View>

      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          className="flex-1"
          contentContainerClassName="flex-grow px-container-margin pb-8"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View className="w-full max-w-md flex-1 self-center">
            <View className="flex-1 justify-center">
              <View className="mb-section-gap">
                <Text className="text-display font-sans-extrabold text-on-background">
                  {title}
                </Text>
                <Text className="mt-2 text-body-lg font-sans-regular text-on-surface-variant">
                  {subtitle}
                </Text>
              </View>

              <View className="gap-0">{children}</View>
            </View>

            <View className="py-8">
              <View className="flex-row items-center justify-center">
                <Text className="font-sans-regular text-body-md text-on-surface-variant">
                  {footerPrompt}{" "}
                </Text>
                <Link href={footerHref} asChild>
                  <Pressable hitSlop={10}>
                    <Text className="font-sans-bold text-body-md text-primary">
                      {footerAction}
                    </Text>
                  </Pressable>
                </Link>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export function AuthInput({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  secureTextEntry,
  autoComplete,
  keyboardType = "default",
  rightAction,
}: AuthInputProps) {
  return (
    <View className="mb-4">
      {label ? (
        <Text className="mb-1.5 ml-1 font-sans-semibold text-label-md text-on-surface-variant">
          {label}
        </Text>
      ) : null}
      <View
        className={[
          "h-input-height flex-row items-center rounded-xl border bg-surface-container-lowest px-4",
          error ? "border-error" : "border-outline-variant",
        ].join(" ")}
      >
        <TextInput
          className="h-full flex-1 font-sans-regular text-body-md text-on-surface"
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#737686"
          secureTextEntry={secureTextEntry}
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete={autoComplete}
          keyboardType={keyboardType}
          textContentType={
            autoComplete === "new-password"
              ? "newPassword"
              : autoComplete === "password"
                ? "password"
                : autoComplete === "email"
                  ? "emailAddress"
                  : autoComplete === "one-time-code"
                    ? "oneTimeCode"
                    : "none"
          }
        />
        {rightAction}
      </View>
      {error ? (
        <Text className="mt-2 ml-1 font-sans-medium text-label-md text-error">
          {error}
        </Text>
      ) : null}
    </View>
  );
}

export function PasswordVisibilityButton({
  visible,
  onPress,
}: {
  visible: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      className="size-9 items-center justify-center"
      hitSlop={8}
      onPress={onPress}
    >
      <Ionicons
        name={visible ? "eye-off-outline" : "eye-outline"}
        size={20}
        color="#434655"
      />
    </Pressable>
  );
}

export function AuthButton({
  label,
  onPress,
  disabled,
  loading,
  variant = "primary",
}: AuthButtonProps) {
  const baseClass =
    variant === "primary"
      ? "button-primary mt-1"
      : "h-button-height flex-row items-center justify-center rounded-xl border border-outline-variant bg-card px-5";

  return (
    <Pressable
      className={[baseClass, disabled ? "opacity-60" : "active:opacity-80"].join(
        " ",
      )}
      disabled={disabled || loading}
      onPress={onPress}
    >
      {loading ? (
        <ActivityIndicator color={variant === "primary" ? "#ffffff" : "#004ac6"} />
      ) : (
        <Text
          className={
            variant === "primary"
              ? "font-sans-bold text-body-lg text-on-primary"
              : "font-sans-semibold text-body-lg text-on-surface"
          }
        >
          {label}
        </Text>
      )}
    </Pressable>
  );
}

export function GoogleAuthButton({
  onPress,
  disabled,
  loading,
}: {
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
}) {
  return (
    <Pressable
      className={[
        "h-button-height flex-row items-center justify-center rounded-xl border border-outline-variant bg-card px-5",
        disabled ? "opacity-60" : "active:opacity-80",
      ].join(" ")}
      disabled={disabled || loading}
      onPress={onPress}
    >
      {loading ? (
        <ActivityIndicator color="#004ac6" />
      ) : (
        <View className="flex-row items-center gap-3">
          <Text className="font-sans-extrabold text-body-lg text-primary">
            G
          </Text>
          <Text className="font-sans-semibold text-body-lg text-on-surface">
            Continue with Google
          </Text>
        </View>
      )}
    </Pressable>
  );
}

export function DividerLabel({ label }: { label: string }) {
  return (
    <View className="my-7 flex-row items-center gap-4">
      <View className="h-px flex-1 bg-outline-variant" />
      <Text className="font-sans-bold text-label-sm uppercase text-on-surface-variant">
        {label}
      </Text>
      <View className="h-px flex-1 bg-outline-variant" />
    </View>
  );
}
