import "@/global.css";
import { useUser } from "@clerk/expo";
import { useMemo, useState } from "react";
import { FlatList, Image, Pressable, Text, View } from "react-native";

import CreateSubscriptionModal from "@/components/CreateSubscriptionModal";
import ListHeading from "@/components/ListHeading";
import SubscriptionCard from "@/components/SubscriptionCard";
import UpcomingSubscriptionCard from "@/components/UpcomingSubscriptionCard";
import {
  HOME_BALANCE,
  HOME_SUBSCRIPTIONS,
  UPCOMING_SUBSCRIPTIONS,
} from "@/constants/data";
import { icons } from "@/constants/icons";
import { formatCurrency } from "@/lib/utils";
import { styled } from "nativewind";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

export default function App() {
  const { user } = useUser();
  const [isCreateModalVisible, setIsCreateModalVisible] = useState(false);
  const [subscriptions, setSubscriptions] =
    useState<Subscription[]>(HOME_SUBSCRIPTIONS);
  const displayName = useMemo(() => {
    if (!user) return "SubTracker user";
    return (
      user.fullName ||
      user.firstName ||
      user.primaryEmailAddress?.emailAddress ||
      "SubTracker user"
    );
  }, [user]);

  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  const handleCreateSubscription = (subscription: Subscription) => {
    setSubscriptions((currentSubscriptions) => [
      subscription,
      ...currentSubscriptions,
    ]);
  };

  return (
    <SafeAreaView className="flex-1  bg-background p-4 gap-4">
      <FlatList
        ListHeaderComponent={() => (
          <>
            <View className="flex-row mb-2.5 items-center justify-between">
              <View className="flex-row items-center">
                {user?.imageUrl ? (
                  <Image
                    source={{ uri: user.imageUrl }}
                    className="size-16 rounded-full bg-surface-container"
                  />
                ) : (
                  <View className="size-16 items-center justify-center rounded-full bg-primary">
                    <Text className="font-sans-extrabold text-xl text-on-primary">
                      {initials || "ST"}
                    </Text>
                  </View>
                )}
                <Text
                  className="ml-4 max-w-56 text-2xl font-sans-bold text-primary"
                  numberOfLines={1}
                >
                  {displayName}
                </Text>
              </View>
              <Pressable
                hitSlop={8}
                onPress={() => setIsCreateModalVisible(true)}
              >
                <Image source={icons.add} className="size-12" />
              </Pressable>
            </View>

            <View className="my-9 flex flex-col gap-2 px-2">
              <Text className="text-xl font-sans-bold ">
                Good morning, {displayName}
              </Text>
              <Text className="font-sans-ligh text-on-surface-variant">
                Here is your subscription summary
              </Text>
            </View>

            <View className="card gap-3">
              <Text className="text-on-surface-variant text-label-md uppercase text-xl font-sans-semibold tracking-wider mb-1">
                Balance
              </Text>
              <View className="flex-col items-between justify-center gap-2">
                <Text className="text-4xl font-sans-extrabold text-primary">
                  {formatCurrency(HOME_BALANCE.amount)}
                </Text>
                <Text className="text-on-surface-variant font-sans-ligh">
                  Recuring every month
                </Text>
              </View>
            </View>

            <View className="my-4 px-2">
              <ListHeading title="Upcoming" />
              <FlatList
                data={UPCOMING_SUBSCRIPTIONS}
                renderItem={({ item }) => (
                  <UpcomingSubscriptionCard {...item} key={item.id} />
                )}
                keyExtractor={(item) => item.id}
                horizontal
                ListEmptyComponent={
                  <Text className="text-xl text-gray-500/60 font-sans-bold mt-4 text-center">
                    No upcoming renewals yet.
                  </Text>
                }
              />
            </View>

            <ListHeading title="All subscriptions" />
          </>
        )}
        data={subscriptions}
        renderItem={(item) => (
          <SubscriptionCard
            {...item.item}
            expanded={false}
            onPress={() => {}}
          />
        )}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <View>
            <Text className="text-xl text-gray-500/60 font-sans-bold mt-4 text-center"></Text>
            No subscriptions to show
          </View>
        }
      />

      <CreateSubscriptionModal
        visible={isCreateModalVisible}
        onClose={() => setIsCreateModalVisible(false)}
        onCreate={handleCreateSubscription}
      />
    </SafeAreaView>
  );
}
