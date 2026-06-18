import { formatCurrency } from "@/lib/utils";
import { useRouter } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";

const SubscriptionCard = ({
  id,
  name,
  plan,
  category,
  paymentMethod,
  status,
  startDate,
  price,
  currency,
  icon,
  billing,
  renewalDate,
  color,
  frequency,
}: SubscriptionCardProps) => {
  const router = useRouter();

  return (
    <Pressable
      onPress={() =>
        router.push({
          pathname: "/subscription/[id]",
          params: {
            id,
            name,
            plan,
            category,
            paymentMethod,
            status,
            startDate,
            price: String(price),
            currency,
            billing,
            renewalDate,
            color,
            frequency,
          },
        })
      }
      className="mx-2 h-[112px] flex-row items-center rounded-3xl border border-outline-variant bg-card px-5 mb-5"
    >
      {/* Left icon circle */}
      <View className="mr-4 h-14 w-14 items-center justify-center rounded-full bg-error-container">
        <Image source={icon} className="h-7 w-7" resizeMode="contain" />
      </View>

      {/* Middle content */}
      <View className="flex-1">
        <Text className="font-sans-bold  text-on-surface">{name}</Text>

        <Text className="mt-1 font-sans-semibold text-on-surface-variant">
          Entertainment
        </Text>

        <Text className="font-sans-medium  text-on-surface-variant">
          Next: Jun 17
        </Text>
      </View>

      {/* Right price content */}
      <View className=" items-end">
        <Text className="font-sans-bold  text-on-surface">
          {formatCurrency(price, currency)}
        </Text>

        <Text className="font-sans-medium  text-on-surface-variant">
          /{billing}
        </Text>

        <View className="mt-1 rounded-full bg-soft-blue px-3 py-0.5">
          <Text className="font-sans-bold text-primary">ACTIVE</Text>
        </View>
      </View>
    </Pressable>
  );
};

export default SubscriptionCard;
