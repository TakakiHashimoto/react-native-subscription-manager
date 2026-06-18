import { Ionicons } from "@expo/vector-icons";
import dayjs from "dayjs";
import { useLocalSearchParams, useRouter } from "expo-router";
import { styled } from "nativewind";
import { Alert, Image, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

import { HOME_SUBSCRIPTIONS } from "@/constants/data";
import { icons } from "@/constants/icons";
import {
  formatCurrency,
  formatStatusLabel,
  formatSubscriptionDateTime,
} from "@/lib/utils";

const SafeAreaView = styled(RNSafeAreaView);

type DetailRowProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
};

const DetailRow = ({ icon, label, value }: DetailRowProps) => (
  <View className="flex-row items-center py-4">
    <View className="icon-slot bg-surface-container-high">
      <Ionicons name={icon} size={20} color="#434655" />
    </View>
    <View className="ml-3 flex-1">
      <Text className="font-sans-medium text-on-surface-variant">{label}</Text>
      <Text className="mt-1 font-sans-bold text-on-surface">{value}</Text>
    </View>
  </View>
);

const getMonthlyAmount = (subscription: Subscription) => {
  const billing = subscription.billing.toLowerCase();

  if (billing.includes("year")) {
    return subscription.price / 12;
  }

  return subscription.price;
};

const getDaysUntilRenewal = (renewalDate?: string) => {
  if (!renewalDate) return "No renewal date";

  const renewal = dayjs(renewalDate);
  if (!renewal.isValid()) return "No renewal date";

  const days = renewal.startOf("day").diff(dayjs().startOf("day"), "day");

  if (days < 0) return "Renewal date passed";
  if (days === 0) return "Due today";
  if (days === 1) return "Due tomorrow";
  return `Due in ${days} days`;
};

const getParam = (value?: string | string[]) =>
  Array.isArray(value) ? value[0] : value;

const getFrequency = (value?: string | string[]) => {
  const frequency = getParam(value);
  return frequency === "Monthly" || frequency === "Yearly"
    ? frequency
    : undefined;
};

export default function SubscriptionDetailPage() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    id: string;
    name?: string;
    plan?: string;
    category?: string;
    paymentMethod?: string;
    status?: string;
    startDate?: string;
    price?: string;
    currency?: string;
    billing?: string;
    renewalDate?: string;
    color?: string;
    frequency?: string;
  }>();
  const id = getParam(params.id);
  const routeName = getParam(params.name);
  const routePrice = Number(getParam(params.price));
  const routeBilling = getParam(params.billing);
  const staticSubscription = HOME_SUBSCRIPTIONS.find((item) => item.id === id);
  const routeSubscription =
    id && routeName && Number.isFinite(routePrice) && routeBilling
      ? ({
          id,
          name: routeName,
          plan: getParam(params.plan),
          category: getParam(params.category),
          paymentMethod: getParam(params.paymentMethod),
          status: getParam(params.status),
          startDate: getParam(params.startDate),
          price: routePrice,
          currency: getParam(params.currency),
          billing: routeBilling,
          renewalDate: getParam(params.renewalDate),
          color: getParam(params.color),
          frequency: getFrequency(params.frequency),
          icon: icons.wallet,
        } satisfies Subscription)
      : null;
  const subscription = staticSubscription || routeSubscription;

  if (!subscription) {
    return (
      <SafeAreaView className="flex-1 bg-background px-4">
        <View className="flex-row items-center py-4">
          <Pressable
            className="icon-slot bg-surface-container-high"
            hitSlop={8}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={22} color="#191b23" />
          </Pressable>
        </View>

        <View className="flex-1 items-center justify-center px-6">
          <Text className="text-center font-sans-extrabold text-on-background">
            Subscription not found
          </Text>
          <Text className="mt-2 text-center font-sans-regular text-on-surface-variant">
            This subscription may have been removed or renamed.
          </Text>
          <Pressable
            className="button-primary mt-6"
            onPress={() => router.replace("/(tabs)")}
          >
            <Text className="font-sans-bold text-on-primary">Back to home</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const monthlyAmount = getMonthlyAmount(subscription);
  const nextPayment = formatSubscriptionDateTime(subscription.renewalDate);
  const startedOn = formatSubscriptionDateTime(subscription.startDate);
  const statusLabel = formatStatusLabel(subscription.status);
  const renewalHint = getDaysUntilRenewal(subscription.renewalDate);

  const handleEdit = () => {
    Alert.alert("Edit subscription", "Editing will be available soon.");
  };

  const handleDelete = () => {
    Alert.alert(
      "Delete subscription",
      `Remove ${subscription.name} from your subscriptions?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => router.replace("/(tabs)"),
        },
      ],
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-4 pb-32 pt-4"
        showsVerticalScrollIndicator={false}
      >
        <View className="mb-6 flex-row items-center justify-between">
          <Pressable
            className="icon-slot bg-surface-container-high"
            hitSlop={8}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={22} color="#191b23" />
          </Pressable>

          <View className="rounded-full bg-soft-blue px-4 py-2">
            <Text className="font-sans-bold uppercase text-primary">
              {statusLabel}
            </Text>
          </View>
        </View>

        <View className="card mb-5">
          <View className="flex-row items-center">
            <View
              className="size-16 items-center justify-center rounded-full"
              style={{ backgroundColor: subscription.color || "#ffdad6" }}
            >
              <Image
                source={subscription.icon}
                className="size-8"
                resizeMode="contain"
              />
            </View>

            <View className="ml-4 flex-1">
              <Text
                className="font-sans-extrabold text-on-surface"
                numberOfLines={2}
              >
                {subscription.name}
              </Text>
              <Text className="mt-1 font-sans-medium text-on-surface-variant">
                {subscription.plan || subscription.category || "Subscription"}
              </Text>
            </View>
          </View>
        </View>

        <View className="mb-5 rounded-3xl bg-primary p-5">
          <Text className="font-sans-semibold uppercase text-on-primary/80">
            Quick summary
          </Text>
          <Text className="mt-2 font-sans-extrabold text-4xl text-on-primary">
            {formatCurrency(monthlyAmount, subscription.currency)}
          </Text>
          <Text className="mt-1 font-sans-medium text-on-primary/80">
            estimated monthly cost
          </Text>
        </View>

        <View className="card-soft mb-5">
          <DetailRow
            icon="calendar-outline"
            label="Next payment"
            value={`${nextPayment} · ${renewalHint}`}
          />
          <View className="h-px bg-outline-variant" />
          <DetailRow icon="flag-outline" label="Started on" value={startedOn} />
          <View className="h-px bg-outline-variant" />
          <DetailRow
            icon="card-outline"
            label="Payment method"
            value={subscription.paymentMethod || "Not provided"}
          />
          <View className="h-px bg-outline-variant" />
          <DetailRow
            icon="repeat-outline"
            label="Billing cycle"
            value={subscription.billing}
          />
        </View>

        <View className="card mb-5 gap-3">
          <Text className="font-sans-semibold uppercase text-on-surface-variant">
            More details
          </Text>
          <View className="flex-row justify-between">
            <Text className="font-sans-medium text-on-surface-variant">
              Category
            </Text>
            <Text className="font-sans-bold text-on-surface">
              {subscription.category || "Uncategorized"}
            </Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="font-sans-medium  text-on-surface-variant">
              Current charge
            </Text>
            <Text className="font-sans-bold text-on-surface">
              {formatCurrency(subscription.price, subscription.currency)}
            </Text>
          </View>
        </View>

        <View className="gap-3">
          <Pressable
            className="button-primary flex-row gap-2 active:opacity-80"
            onPress={handleEdit}
          >
            <Ionicons name="create-outline" size={20} color="#ffffff" />
            <Text className="font-sans-bold text-on-primary">
              Edit subscription
            </Text>
          </Pressable>

          <Pressable
            className="button-danger flex-row gap-2 active:opacity-80"
            onPress={handleDelete}
          >
            <Ionicons name="trash-outline" size={20} color="#ba1a1a" />
            <Text className="font-sans-bold text-error">
              Delete subscription
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
