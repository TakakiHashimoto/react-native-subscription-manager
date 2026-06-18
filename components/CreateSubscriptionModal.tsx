import { Ionicons } from "@expo/vector-icons";
import { clsx } from "clsx";
import dayjs from "dayjs";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

import { icons } from "@/constants/icons";

type Frequency = "Monthly" | "Yearly";

type CreateSubscriptionModalProps = {
  visible: boolean;
  onClose: () => void;
  onCreate: (subscription: Subscription) => void;
};

const frequencies: Frequency[] = ["Monthly", "Yearly"];

const categories = [
  "Entertainment",
  "AI Tools",
  "Developer Tools",
  "Design",
  "Productivity",
  "Cloud",
  "Music",
  "Other",
] as const;

const categoryColors: Record<(typeof categories)[number], string> = {
  Entertainment: "#ffdad6",
  "AI Tools": "#b8d4e3",
  "Developer Tools": "#e8def8",
  Design: "#f5c542",
  Productivity: "#d5e4f8",
  Cloud: "#dbeafe",
  Music: "#b8e8d0",
  Other: "#e1e2ed",
};

const createSubscriptionId = (name: string) => {
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `${slug || "subscription"}-${Date.now()}`;
};

export default function CreateSubscriptionModal({
  visible,
  onClose,
  onCreate,
}: CreateSubscriptionModalProps) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [frequency, setFrequency] = useState<Frequency>("Monthly");
  const [category, setCategory] =
    useState<(typeof categories)[number]>("Entertainment");
  const [error, setError] = useState("");

  const resetForm = () => {
    setName("");
    setPrice("");
    setFrequency("Monthly");
    setCategory("Entertainment");
    setError("");
  };

  const handleClose = () => {
    setError("");
    onClose();
  };

  const handleSubmit = () => {
    const trimmedName = name.trim();
    const numericPrice = Number(price);

    if (!trimmedName) {
      setError("Enter a subscription name.");
      return;
    }

    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setError("Enter a valid price greater than 0.");
      return;
    }

    const startDate = dayjs();
    const renewalDate =
      frequency === "Monthly" ? startDate.add(1, "month") : startDate.add(1, "year");

    const subscription: Subscription = {
      id: createSubscriptionId(trimmedName),
      name: trimmedName,
      price: numericPrice,
      frequency,
      category,
      status: "active",
      startDate: startDate.toISOString(),
      renewalDate: renewalDate.toISOString(),
      icon: icons.wallet,
      billing: frequency,
      paymentMethod: "Not set",
      currency: "USD",
      color: categoryColors[category],
    };

    onCreate(subscription);
    resetForm();
    onClose();
  };

  const isSubmitDisabled = !name.trim() || Number(price) <= 0;

  return (
    <Modal
      animationType="slide"
      transparent
      visible={visible}
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="modal-overlay"
      >
        <Pressable className="flex-1" onPress={handleClose} />

        <View className="modal-panel">
          <View className="modal-header">
            <Text className="font-sans-extrabold text-headline-lg text-on-background">
              New Subscription
            </Text>
            <Pressable
              className="icon-slot bg-surface-container-high"
              hitSlop={8}
              onPress={handleClose}
            >
              <Ionicons name="close" size={22} color="#191b23" />
            </Pressable>
          </View>

          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View className="mb-4">
              <Text className="mb-1.5 ml-1 font-sans-semibold text-label-md text-on-surface-variant">
                Name
              </Text>
              <TextInput
                className="auth-input"
                value={name}
                onChangeText={setName}
                placeholder="Netflix, ChatGPT, Figma..."
                placeholderTextColor="#737686"
                autoCapitalize="words"
              />
            </View>

            <View className="mb-4">
              <Text className="mb-1.5 ml-1 font-sans-semibold text-label-md text-on-surface-variant">
                Price
              </Text>
              <TextInput
                className="auth-input"
                value={price}
                onChangeText={setPrice}
                placeholder="12.99"
                placeholderTextColor="#737686"
                keyboardType="decimal-pad"
              />
            </View>

            <View className="mb-4">
              <Text className="mb-2 ml-1 font-sans-semibold text-label-md text-on-surface-variant">
                Frequency
              </Text>
              <View className="flex-row gap-3">
                {frequencies.map((option) => {
                  const isActive = frequency === option;

                  return (
                    <Pressable
                      key={option}
                      className={clsx(
                        isActive ? "picker-option-active" : "picker-option",
                      )}
                      onPress={() => setFrequency(option)}
                    >
                      <Text
                        className={clsx(
                          "font-sans-bold text-body-md",
                          isActive ? "text-on-primary" : "text-on-surface",
                        )}
                      >
                        {option}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <View className="mb-4">
              <Text className="mb-2 ml-1 font-sans-semibold text-label-md text-on-surface-variant">
                Category
              </Text>
              <View className="flex-row flex-wrap gap-2">
                {categories.map((option) => {
                  const isActive = category === option;

                  return (
                    <Pressable
                      key={option}
                      className={clsx(
                        isActive ? "category-chip-active" : "category-chip",
                      )}
                      onPress={() => setCategory(option)}
                    >
                      <Text
                        className={clsx(
                          "font-sans-semibold text-label-md",
                          isActive ? "text-on-primary" : "text-on-surface-variant",
                        )}
                      >
                        {option}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {error ? (
              <Text className="mb-4 ml-1 font-sans-medium text-label-md text-error">
                {error}
              </Text>
            ) : null}

            <Pressable
              className={clsx(
                isSubmitDisabled ? "auth-button-disabled" : "auth-button",
              )}
              disabled={isSubmitDisabled}
              onPress={handleSubmit}
            >
              <Text className="font-sans-bold text-body-lg text-on-primary">
                Add subscription
              </Text>
            </Pressable>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
