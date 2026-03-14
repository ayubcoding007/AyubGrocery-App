import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { assets } from "../assets/assets";

const Banner = () => {
  const navigation = useNavigation();

  return (
    <ImageBackground
      source={assets.main_banner_bg}
      style={styles.bannerImage}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Text style={styles.heading}>
          Fresh groceries delivered fast, straight to your doorstep.
        </Text>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate("Products")}
          >
            <Text style={styles.buttonText}>Shop Now</Text>
           
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, { marginRight: 0 }]}
            onPress={() => navigation.navigate("Products")}
          >
            <Text style={styles.buttonText}>Explore Deals</Text>
          
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
};

export default Banner;

const styles = StyleSheet.create({
  bannerImage: {
    width: "100%",
    height: 250,
    justifyContent: "flex-end",
  },

  overlay: {
    backgroundColor: "rgba(255,255,255,0.85)",
    padding: 16,
    margin: 16,
    borderRadius: 12,
  },

  heading: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
    lineHeight: 26,
    maxWidth: 280,
  },

  buttonRow: {
    flexDirection: "row",
    marginTop: 16,
  },

  button: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#4CAF50",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 6,
    marginRight: 12, // ✅ gap fix
  },

  buttonText: {
    color: "#fff",
    fontWeight: "600",
    marginRight: 6,
  },

  
});
