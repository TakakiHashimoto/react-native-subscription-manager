import "@/global.css";
import { RouteLoading } from "@/components/RouteLoading";
import { useAuth } from "@clerk/expo";
import { Redirect, Stack } from "expo-router";

import { homeHref } from "@/lib/auth";

export default function RootLayout() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) {
    return <RouteLoading label="Checking your session..." />;
  }

  if (isSignedIn) {
    return <Redirect href={homeHref} />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
