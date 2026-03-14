import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

const NewsLetter = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = () => {
    if (!email) {
      Alert.alert("Error", "Please enter your email");
      return;
    }

    Alert.alert("Success", "Subscribed successfully!");
    setEmail("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Never Miss a Deal!</Text>

      <Text style={styles.subtitle}>
        Subscribe to get the latest offers, new arrivals, and exclusive
        discounts
      </Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Enter your email id"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholderTextColor="#9CA3AF" 
        />

        <TouchableOpacity style={styles.button} onPress={handleSubscribe}>
          <Text style={styles.buttonText}>Subscribe</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default NewsLetter;

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: {
    marginVertical: 40,
    paddingHorizontal: 16,
    alignItems: "center",
    backgroundColor: "#ffffff", 
  },

  title: {
    fontSize: 24,
    fontWeight: "600",
    textAlign: "center",
    color: "#000000", 
  },

  subtitle: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    marginTop: 6,
    marginBottom: 20,
    maxWidth: 300,
  },

  form: {
    flexDirection: "row",
    width: "100%",
    maxWidth: 400,
    height: 48,
  },

  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRightWidth: 0,
    paddingHorizontal: 12,
    borderTopLeftRadius: 6,
    borderBottomLeftRadius: 6,
    backgroundColor: "#ffffff", 
    color: "#111827",           
  },

  button: {
    backgroundColor: "#6366F1",
    paddingHorizontal: 20,
    justifyContent: "center",
    borderTopRightRadius: 6,
    borderBottomRightRadius: 6,
  },

  buttonText: {
    color: "#ffffff",
    fontWeight: "600",
  },
});
