import { formatCurrency } from "@/lib/utils";
import { Image, Text, View } from "react-native";

const UpcomingSubscriptionCard = ({
  name,
  icon,
  price,
  daysLeft,
  currency,
}: UpcomingSubscription) => {
  return (
    <View className="card max-w-150 my-4 flex-col items-start justify-end mr-3">
      <View className="flex-row items-center gap-2">
        <View>
          <Image source={icon} className="w-12 h-12" />
        </View>
        <View>
          <Text className="text-on-surface font-sans-bold text-xl">{name}</Text>
          <Text className="text-gray-500/80 font-sans-regular">
            {daysLeft > 1 ? `${daysLeft} days left` : "Tomorrow"}
          </Text>
        </View>
      </View>

      <View className="text-left">
        <Text className="font-sans-extra-bold text-2xl ">
          {formatCurrency(price, currency)}
        </Text>
      </View>
    </View>
  );
};

export default UpcomingSubscriptionCard;
