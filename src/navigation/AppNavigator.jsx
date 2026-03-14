import React from "react";
import { View, ActivityIndicator } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import TabNavigator from "./TabNavigator";
import LoginScreen from "../auth/LoginScreen";
import { useAppContext } from "../context/AppContext";

import ProductCategoryScreen from "../screens/ProductCategoryScreen";
import AddressScreen from "../screens/AddressScreen";
import MyOrdersScreen from "../screens/MyOrdersScreen";
import SingleProductScreen from "../screens/SingleProductScreen";
import ProductCard from "../components/ProductCard";

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  const { user, loading } = useAppContext(); 


  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#fff",
        }}
      >
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : (
          <>
            {/* Tabs */}
            <Stack.Screen name="Main" component={TabNavigator} />

            {/* Stack pages */}
            <Stack.Screen
              name="MyOrders"
              component={MyOrdersScreen}
              options={{ headerShown: true }}
            />

            <Stack.Screen
              name="Address"
              component={AddressScreen}
              options={{ headerShown: true }}
            />

            <Stack.Screen
              name="ProductCategory"
              component={ProductCategoryScreen}
            />

            <Stack.Screen
              name="SProduct"
              component={SingleProductScreen}
              options={{ headerShown: true }}
            />

            <Stack.Screen
              name="ProductCard"
              component={ProductCard}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;



