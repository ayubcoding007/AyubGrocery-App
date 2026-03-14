import { View, ActivityIndicator } from "react-native";

const SplashScreen = () => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#eaeaea",
        
      }}
    >
      <ActivityIndicator size="large" />
    </View>
  );
};

export default SplashScreen;
