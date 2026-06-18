import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

type Props = { title: string };

const ListHeading = ({ title }: Props) => {
  return (
    <View className="flex-row items-center justify-between px-3 mb-2">
      <Text className="text-on-surface text-2xl font-sans-bold">{title}</Text>
      <TouchableOpacity className="rounded-full border border-primary px-4 py-1;">
        <Text className="text-lg font-sans-semibold text-primary">
          View All
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default ListHeading;
