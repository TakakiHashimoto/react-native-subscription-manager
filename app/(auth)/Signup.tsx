import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const Signup = () => {
  return (
    <View>
      <Text>Sign up</Text>
      <Link href="/(auth)/Signin">Sign In</Link>
    </View>
  );
};

export default Signup;
