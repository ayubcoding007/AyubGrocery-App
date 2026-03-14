// ProfileScreen.js
import React from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";

const ProfileScreen = ({ navigation }) => {
  

  const { user, logout } = useAppContext();

  const handleLogout = async () => {
    await logout(); 
  };

  if (!user) {
    return (
      <View style={styles.center}>
        <Text>Please login first.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* PROFILE IMAGE */}
      <Image
        source={assets.profile_icon}
        style={styles.profileImage}
      />

      {/* USER NAME */}
      <Text style={styles.userName}>
        {user.name || user.email}
      </Text>

      {/* USER EMAIL (OPTIONAL) */}
      {user.email && (
        <Text style={styles.userEmail}>{user.email}</Text>
      )}

      {/* MY ORDERS */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("MyOrders")}
      >
        <Text style={styles.buttonText}>My Orders</Text>
      </TouchableOpacity>

      {/* LOGOUT */}
      <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ProfileScreen;

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  userName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: "#666",
    marginBottom: 20,
  },
  button: {
    width: "70%",
    backgroundColor: "#547792",
    padding: 12,
    marginVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
  },
});