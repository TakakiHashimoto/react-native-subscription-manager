import { RouteLoading } from "@/components/RouteLoading";
import { useAuth } from "@clerk/expo";
import { tabs } from "@/constants/data";
import { components } from "@/constants/theme";
import { Redirect, Tabs } from "expo-router";
import { Image, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { signInHref } from "@/lib/auth";

const tabBar = components.tabBar;

const TabIcon = ({
  focused,
  icon,
  color,
}: TabIconProps & { color: string }) => {
  return (
    <View
      className={
        focused
          ? "items-center justify-center rounded-full bg-secondary-container px-4 py-2"
          : "items-center justify-center px-4 py-2"
      }
    >
      <Image source={icon} className="h-6 w-6" tintColor={color} />
    </View>
  );
};

const TabLayout = () => {
  const insets = useSafeAreaInsets();
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) {
    return <RouteLoading label="Checking your session..." />;
  }

  if (!isSignedIn) {
    return <Redirect href={signInHref} />;
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarStyle: {
          position: "absolute",
          bottom: Math.max(insets.bottom, tabBar.horizontalInset),

          height: tabBar.height,
          marginHorizontal: tabBar.horizontalInset,
          borderRadius: tabBar.radius,
          backgroundColor: "#191b23",
          borderTopWidth: 1,
          borderTopColor: "#c3c6d7",
          borderTopLeftRadius: 32,
          borderTopRightRadius: 32,
          paddingHorizontal: 16,
          paddingTop: 8,
          paddingBottom: 32,
        },

        tabBarIconStyle: { marginBottom: 4 },

        tabBarActiveTintColor: "white",
        tabBarInactiveTintColor: "#576676",

        tabBarLabelStyle: { fontSize: 12, fontWeight: "600" },
      }}
    >
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ focused, color }) => (
              <TabIcon focused={focused} icon={tab.icon} color={color} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
};

export default TabLayout;
