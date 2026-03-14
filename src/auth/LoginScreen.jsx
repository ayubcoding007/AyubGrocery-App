import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Keyboard,
  TouchableWithoutFeedback,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useAppContext } from "../context/AppContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { assets } from "../assets/assets";

const LoginScreen = () => {

  /* ================= STATE ================= */
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  /* ================= NAVIGATION & CONTEXT ================= */
  const navigation = useNavigation();
  const { axios, setUser } = useAppContext();

  /* ================= SUBMIT ================= */
  const handleSubmit = async () => {

    if (!email || !password || (mode === "register" && !name)) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    try {

      setLoading(true);

      const { data } = await axios.post(`/api/user/${mode}`, {
        name,
        email,
        password,
      });

      if (!data?.success) {
        Alert.alert("Error", data?.message || "Something went wrong");
        return;
      }

      /* ===== REGISTER FLOW ===== */
      if (mode === "register") {

        Alert.alert("Success", "User created successfully 🎉 Please login");

        setName("");
        setEmail("");
        setPassword("");
        setMode("login");
        return;
      }

      /* ===== LOGIN FLOW ===== */
      if (mode === "login") {

        if (data?.token) {
          await AsyncStorage.setItem("token", data.token);
          await AsyncStorage.removeItem("isLoggedOut");
        }

        await AsyncStorage.removeItem("isLoggedOut");

        if (data?.user) {
          setUser(data.user);
        }

        setEmail("");
        setPassword("");

        Alert.alert("Success", "Login successful ✅");
      }

    } catch (error) {

      Alert.alert(
        "Error",
        error?.response?.data?.message || error.message
      );

    } finally {
      setLoading(false);
    }
  };

  /* ================= UI ================= */

  return (

    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >

      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>

        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >

          {/* ===== LOGO ===== */}
          <View style={styles.logoBox}>
            <Image source={assets.ayub_grocery} style={styles.logo} />
          </View>

          <Text style={styles.title}>
            {mode === "login" ? "User Login" : "Create Account"}
          </Text>

          {mode === "register" && (
            <TextInput
              placeholder="Name"
              value={name}
              onChangeText={setName}
              style={styles.input}
              placeholderTextColor="#888"
            />
          )}

          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor="#888"
          />

          <TextInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            style={styles.input}
            secureTextEntry
            placeholderTextColor="#888"
          />

          <TouchableOpacity
            style={[styles.button, loading && { opacity: 0.7 }]}
            onPress={handleSubmit}
            disabled={loading}
          >

            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>
                {mode === "login" ? "Login" : "Register"}
              </Text>
            )}

          </TouchableOpacity>

          {mode === "login" ? (
            <Text style={styles.switchText}>
              New user?{" "}
              <Text style={styles.link} onPress={() => setMode("register")}>
                Create account
              </Text>
            </Text>
          ) : (
            <Text style={styles.switchText}>
              Already have an account?{" "}
              <Text style={styles.link} onPress={() => setMode("login")}>
                Login
              </Text>
            </Text>
          )}

        </ScrollView>

      </TouchableWithoutFeedback>

    </KeyboardAvoidingView>
  );
};

export default LoginScreen;


/* ================= STYLES ================= */

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },

  logoBox: {
    marginBottom: 25,
  },

  logo: {
    width: 150,
    height: 150,
    resizeMode: "contain",
    borderRadius: 30,
  },

  title: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 20,
    color: "#000",
  },

  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    backgroundColor: "#fff",
    color: "#000",
  },

  button: {
    width: "100%",
    backgroundColor: "#6366f1",
    padding: 14,
    borderRadius: 8,
    marginTop: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },

  switchText: {
    marginTop: 18,
    color: "#555",
  },

  link: {
    color: "#6366f1",
    fontWeight: "600",
  },

});