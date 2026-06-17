import "@/global.css";
import { Link } from "expo-router";
import { Text } from "react-native";

import { styled } from "nativewind";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

export default function App() {
  return (
    <SafeAreaView className="flex-1  bg-background p-4">
      <Text className="text-5xl  text-primary font-sans-bold mb-3">HOME</Text>
      <Link
        href="/Onboarding"
        className="bg-on-background rounded-md w-full text-surface font-sans-bold py-5 px-4 my-2 "
      >
        Go to Onboarding
      </Link>

      <Link
        href="/(auth)/Signup"
        className="bg-on-background w-full rounded-md text-surface font-sans-bold py-5 px-4 my-2"
      >
        Go to Sign up
      </Link>
      <Link
        href="/(auth)/Signin"
        className="bg-on-background rounded-md w-full text-surface font-sans-bold py-5 px-4 my-2"
      >
        Go to Sign In
      </Link>
    </SafeAreaView>
  );
}
