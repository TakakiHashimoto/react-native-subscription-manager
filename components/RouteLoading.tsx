import { ActivityIndicator, Text, View } from "react-native";

export function RouteLoading({ label = "Loading..." }: { label?: string }) {
  return (
    <View className="flex-1 items-center justify-center bg-background px-6">
      <ActivityIndicator color="#004ac6" />
      <Text className="mt-3 text-center font-sans-medium text-body-md text-on-surface-variant">
        {label}
      </Text>
    </View>
  );
}
