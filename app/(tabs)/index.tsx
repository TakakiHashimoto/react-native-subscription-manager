import "@/global.css";
import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-xl font-bold text-success">
        Welcome to Nativewind!
      </Text>
      <Link
        href="/Onboarding"
        className="bg-on-background rounded-md text-surface py-3 px-4 my-2"
      >
        Go to Onboarding
      </Link>

      <Link
        href="/(auth)/Signup"
        className="bg-on-background rounded-md text-surface py-3 px-4 my-2"
      >
        Go to Sign up
      </Link>
      <Link
        href="/(auth)/Signin"
        className="bg-on-background rounded-md text-surface py-3 px-4 my-2"
      >
        Go to Sign In
      </Link>

      <Link href="/subscription/spotify">Spotify</Link>
      <Link
        href={{ pathname: "/subscription/[id]", params: { id: "chat-gpt" } }}
      >
        Chat GPT
      </Link>
    </View>
  );
}
