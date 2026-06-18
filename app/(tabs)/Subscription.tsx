import { styled } from "nativewind";
import { useMemo, useState } from "react";
import { FlatList, Keyboard, Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

import SubscriptionCard from "@/components/SubscriptionCard";
import { HOME_SUBSCRIPTIONS } from "@/constants/data";
import { formatCurrency } from "@/lib/utils";

const SafeAreaView = styled(RNSafeAreaView);

const totalMonthlySpend = HOME_SUBSCRIPTIONS.reduce((total, subscription) => {
  const billing = subscription.billing.toLowerCase();
  const monthlyPrice = billing.includes("year")
    ? subscription.price / 12
    : subscription.price;

  return total + monthlyPrice;
}, 0);

const Subscription = () => {
  const [searchTerm, setSearchTerm] = useState<string>("");

  const filteredData = useMemo(() => {
    const normalizedQuery = searchTerm.trim().toLowerCase();

    if (!normalizedQuery) return HOME_SUBSCRIPTIONS;

    return HOME_SUBSCRIPTIONS.filter((subscription) => {
      const searchableText = [
        subscription.name,
        subscription.plan,
        subscription.category,
        subscription.billing,
        subscription.paymentMethod,
        subscription.status,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(normalizedQuery);
    });
  }, [searchTerm]);

  return (
    <SafeAreaView className="flex-1 bg-background">
      <Pressable className="px-6 pt-4" onPress={Keyboard.dismiss}>
        <Text className="font-sans-extrabold text-on-background">
          Subscriptions
        </Text>
        <Text className="mt-2 font-sans-regular text-on-surface-variant">
          All active and saved services in one place.
        </Text>

        <View className="my-4">
          <TextInput
            value={searchTerm}
            onChangeText={setSearchTerm}
            placeholder="Search subscriptions"
            className="input"
            autoCapitalize="none"
            autoCorrect={false}
            onSubmitEditing={() => Keyboard.dismiss()}
            placeholderTextColor="#737686"
            returnKeyType="search"
          />
          {searchTerm ? (
            <Pressable
              className="absolute right-4 top-0 h-input-height justify-center"
              hitSlop={8}
              onPress={() => {
                setSearchTerm("");
                Keyboard.dismiss();
              }}
            >
              <Text className="font-sans-bold text-primary">Clear</Text>
            </Pressable>
          ) : null}
        </View>

        <View className="card mb-6 gap-2">
          <Text className="font-sans-semibold uppercase text-on-surface-variant">
            Monthly estimate
          </Text>
          <Text className="font-sans-extrabold text-4xl text-primary">
            {formatCurrency(totalMonthlySpend)}
          </Text>
          <Text className="font-sans-medium text-on-surface-variant">
            Across {HOME_SUBSCRIPTIONS.length} subscriptions
          </Text>
        </View>

        <Text className="mb-4 font-sans-bold text-on-surface">
          All subscriptions
        </Text>
      </Pressable>

      <FlatList
        contentContainerClassName="px-4 pb-32"
        data={filteredData}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        keyExtractor={(item) => item.id}
        ListEmptyComponent={() => (
          <View className="mt-12 px-6">
            <Text className="text-center font-sans-bold text-on-surface">
              {searchTerm
                ? "No matching subscriptions"
                : "No subscriptions yet"}
            </Text>
            <Text className="mt-2 text-center font-sans-regular text-on-surface-variant">
              {searchTerm
                ? "Try another service, category, billing cycle, or status."
                : "Add a subscription to start tracking upcoming renewals."}
            </Text>
          </View>
        )}
        renderItem={({ item }) => (
          <SubscriptionCard {...item} expanded={false} onPress={() => {}} />
        )}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default Subscription;
