import React from "react";
import { View, Image, Text, ActivityIndicator } from "react-native";

const SplashScreen = () => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#0e265a",
      }}
    >
      <View
        style={{
          width: 200,
          height: 200,
          borderRadius: 100,
          backgroundColor: "#FFFFFF",
          justifyContent: "center",
          alignItems: "center",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: 0.2,
          shadowRadius: 15,
          elevation: 10,
        }}
      >
        <Image
          source={require("../assets/ayub_grocery.png")}
          style={{
            width: 140,
            height: 140,
            resizeMode: "contain",
          }}
        />
      </View>

      <Text
        style={{
          fontSize: 34,
          fontWeight: "bold",
          color: "#FFFFFF",
          marginTop: 25,
          letterSpacing: 2,
        }}
      >
        AyubGrocery
      </Text>

      <Text
        style={{
          fontSize: 14,
          color: "#FFFFFF",
          opacity: 0.9,
          marginTop: 5,
          letterSpacing: 4,
        }}
      >
        Fresh & Healthy Living
      </Text>

      <ActivityIndicator
        size="large"
        color="#FFFFFF"
        style={{ marginTop: 40 }}
      />
    </View>
  );
};
export default SplashScreen;