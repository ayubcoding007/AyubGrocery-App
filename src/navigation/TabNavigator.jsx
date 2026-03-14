import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/HomeScreen";
import ProductsScreen from "../screens/ProductsScreen";
import CartScreen from "../screens/CartScreen";
// import MyOrdersScreen from "../screens/MyOrdersScreen";
import ProfileScreen from "../screens/ProfileScreen";
import { useAppContext } from "../context/AppContext";
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import { assets } from "../assets/assets"
import { Image } from "react-native";

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  const { cartCount, user } = useAppContext();
  const cartCountValue = cartCount ? cartCount() : 0;

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: true,              
        headerTitleAlign: "left",     
        tabBarLabelPosition: "below-icon",
        tabBarStyle: {
          height: 70,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{          
          tabBarLabel: "Home", 
          headerTitle: "AyubGrocery",
          tabBarIcon: ({ color, size }) => (
            <AntDesign name="home" color="#000" size={28} />
          ),
        }}
      />

      <Tab.Screen
        name="Products"
        component={ProductsScreen}
        options={{
          title: "Products",
          tabBarIcon: ({ color, size }) => (
            <Feather name="grid" color="#000" size={28} />
          ),
        }}
      />

      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          title: "Cart",
          tabBarBadge: cartCountValue > 0 ? cartCountValue : undefined,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="cart-outline" color="#000" size={28} />
          ),
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: user ? "Profile" : "Login",
          tabBarIcon: ({ focused }) => (
            <Image
              source={assets.profile_icon}
              style={{
                width: 28,
                height: 28,
                // tintColor: focused ? "" : "",
              }}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;

