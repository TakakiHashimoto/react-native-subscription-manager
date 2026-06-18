import { useAuth, useUser } from "@clerk/expo";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { styled } from "nativewind";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

import { signInHref } from "@/lib/auth";

const SafeAreaView = styled(RNSafeAreaView);

const Settings = () => {
  const router = useRouter();
  const { signOut } = useAuth();
  const { isLoaded, user } = useUser();
  const [isSigningOut, setIsSigningOut] = useState(false);

  const displayName = useMemo(() => {
    if (!user) return "SubTracker user";
    return (
      user.fullName ||
      user.firstName ||
      user.primaryEmailAddress?.emailAddress ||
      "SubTracker user"
    );
  }, [user]);

  const emailAddress =
    user?.primaryEmailAddress?.emailAddress || "No email set";
  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  const handleLogout = async () => {
    setIsSigningOut(true);

    try {
      await signOut();
      router.replace(signInHref);
    } finally {
      setIsSigningOut(false);
    }
  };

  if (!isLoaded) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator color="#004ac6" />
        <Text className="mt-3 font-sans-medium text-body-md text-on-surface-variant">
          Loading settings...
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-4 pb-32 pt-4"
        showsVerticalScrollIndicator={false}
      >
        <View className="mb-8 px-2">
          <Text className="font-sans-extrabold  text-on-background">
            Settings
          </Text>
          <Text className="mt-2 font-sans-regular text-on-surface-variant">
            Manage your account and session.
          </Text>
        </View>

        <View className="card mb-5">
          <Text className="mb-4 font-sans-semibold uppercase text-on-surface-variant">
            Account summary
          </Text>

          <View className="flex-row items-center">
            {user?.imageUrl ? (
              <Image
                source={{ uri: user.imageUrl }}
                className="size-16 rounded-full bg-surface-container"
              />
            ) : (
              <View className="size-16 items-center justify-center rounded-full bg-primary">
                <Text className="font-sans-extrabold text-on-primary">
                  {initials || "ST"}
                </Text>
              </View>
            )}

            <View className="ml-4 flex-1">
              <Text
                className="font-sans-bold text-on-surface"
                numberOfLines={1}
              >
                {displayName}
              </Text>
              <Text
                className="mt-1 font-sans-medium text-on-surface-variant"
                numberOfLines={1}
              >
                {emailAddress}
              </Text>
            </View>
          </View>
        </View>

        <View className="card-soft mb-5 gap-4">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <View className="icon-slot bg-soft-blue">
                <Ionicons name="person-outline" size={20} color="#004ac6" />
              </View>
              <View className="ml-3">
                <Text className="font-sans-bold text-on-surface">
                  User name
                </Text>
                <Text
                  className="mt-1 max-w-64 font-sans-medium text-on-surface-variant"
                  numberOfLines={1}
                >
                  {displayName}
                </Text>
              </View>
            </View>
          </View>

          <View className="h-px bg-outline-variant" />

          <View className="flex-row items-center">
            <View className="icon-slot bg-surface-container-high">
              <Ionicons name="mail-outline" size={20} color="#434655" />
            </View>
            <View className="ml-3 flex-1">
              <Text className="font-sans-bold text-on-surface">Email</Text>
              <Text
                className="mt-1 font-sans-medium text-on-surface-variant"
                numberOfLines={1}
              >
                {emailAddress}
              </Text>
            </View>
          </View>
        </View>

        <Pressable
          className={[
            "button-danger flex-row gap-2",
            isSigningOut ? "opacity-70" : "active:opacity-80",
          ].join(" ")}
          disabled={isSigningOut}
          onPress={handleLogout}
        >
          {isSigningOut ? (
            <ActivityIndicator color="#ba1a1a" />
          ) : (
            <>
              <Ionicons name="log-out-outline" size={20} color="#ba1a1a" />
              <Text className="font-sans-bold text-error">Log out</Text>
            </>
          )}
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Settings;
