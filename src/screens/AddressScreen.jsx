import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Image,
} from "react-native";
import { useEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { useAppContext } from "../context/AppContext";
import Toast from "react-native-toast-message";
import AsyncStorage from "@react-native-async-storage/async-storage";

const AddressScreen = () => {
  const navigation = useNavigation();
  const { axios, user } = useAppContext();

  const [address, setAddress] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
    phone: "",
  });

  const handleChange = (key, value) => {
    setAddress((prev) => ({ ...prev, [key]: value }));
  };

  /* ================= SUBMIT ADDRESS ================= */
  const submitHandler = async () => {
    try {
      const { data } = await axios.post("/api/address/add", { address });

      if (data?.success) {

        /* ⭐ NEW ADDRESS AUTO SELECT FIX */
        if (data?.address?._id) {
          await AsyncStorage.setItem("latest_address", data.address._id);
        }

        Toast.show({
          type: "success",
          text1: "Address saved successfully",
        });

        navigation.goBack();
      } else {
        Toast.show({
          type: "error",
          text1: data?.message || "Failed to save address",
        });
      }
    } catch (error) {
      Toast.show({
        type: "error",
        text1:
          error?.response?.data?.message ||
          error?.message ||
          "Something went wrong",
      });
    }
  };

  /* ================= AUTH CHECK ================= */
  useEffect(() => {
    if (!user) {
      navigation.goBack();
    }
  }, [user]);

  /* ================= UI ================= */
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.formBox}>
          <Text style={styles.heading}>Address Details</Text>

          <View style={styles.row}>
            <Input
              label="First Name"
              value={address.firstName}
              onChange={(v) => handleChange("firstName", v)}
            />
            <Input
              label="Last Name"
              value={address.lastName}
              onChange={(v) => handleChange("lastName", v)}
            />
          </View>

          <Input
            label="Email"
            value={address.email}
            keyboardType="email-address"
            onChange={(v) => handleChange("email", v)}
          />

          <Input
            label="Street"
            value={address.street}
            onChange={(v) => handleChange("street", v)}
          />

          <View style={styles.row}>
            <Input
              label="City"
              value={address.city}
              onChange={(v) => handleChange("city", v)}
            />
            <Input
              label="State"
              value={address.state}
              onChange={(v) => handleChange("state", v)}
            />
          </View>

          <View style={styles.row}>
            <Input
              label="Zip Code"
              value={address.zipCode}
              keyboardType="numeric"
              onChange={(v) => handleChange("zipCode", v)}
            />
            <Input
              label="Country"
              value={address.country}
              onChange={(v) => handleChange("country", v)}
            />
          </View>

          <Input
            label="Phone"
            value={address.phone}
            keyboardType="numeric"
            onChange={(v) => handleChange("phone", v)}
          />

          <TouchableOpacity style={styles.saveBtn} onPress={submitHandler}>
            <Text style={styles.saveText}>Save Address</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

/* ================= INPUT COMPONENT ================= */
const Input = ({ label, value, onChange, keyboardType }) => (
  <View style={{ flex: 1, marginBottom: 12 }}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      value={value}
      onChangeText={onChange}
      keyboardType={keyboardType}
      style={styles.input}
    />
  </View>
);

export default AddressScreen;

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  formBox: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 10,
    elevation: 3,
  },
  heading: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 16,
    color: "#444",
  },
  row: {
    flexDirection: "row",
    gap: 10,
  },
  label: {
    color: "#666",
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
    padding: 10,
  },
  saveBtn: {
    backgroundColor: "#4f46e5",
    padding: 14,
    borderRadius: 8,
    marginTop: 10,
    alignItems: "center",
  },
  saveText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});



