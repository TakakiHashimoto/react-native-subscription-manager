import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const Signin = () => {
  return (
    <View>
      <Text>Sign In</Text>
      <Link href="/(auth)/Signup">Sign up</Link>
    </View>
  );
};

export default Signin;
