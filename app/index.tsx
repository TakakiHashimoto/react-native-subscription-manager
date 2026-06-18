import { RouteLoading } from "@/components/RouteLoading";
import { homeHref, signInHref } from "@/lib/auth";
import { useAuth } from "@clerk/expo";
import { Redirect } from "expo-router";

export default function Index() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) {
    return <RouteLoading label="Opening SubTracker..." />;
  }

  return <Redirect href={isSignedIn ? homeHref : signInHref} />;
}
