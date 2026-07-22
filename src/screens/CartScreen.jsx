import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  ScrollView,
  Modal,
  BackHandler,
} from "react-native";
import { useEffect, useState, useCallback } from "react";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import Toast from "react-native-toast-message";
import { useAppContext } from "../context/AppContext";
import AsyncStorage from "@react-native-async-storage/async-storage";

const CartScreen = () => {
  const navigation = useNavigation();

  const {
    products,
    cartItems,
    addToCart,
    removeFromCart,
    totalCartAmount,
    cartCount,
    setCartItems,
    axios,
    user,
  } = useAppContext();

  const [cartArray, setCartArray] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [paymentOption] = useState("COD");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        navigation.reset({
          index: 0,
          routes: [{ name: "Main", params: { screen: "Home" } }],
        });
        return true;
      }
    );

    return () => backHandler.remove();
  }, [navigation]);

  useEffect(() => {
    navigation.setOptions({
      headerLeft: null,
      headerTitle: "Cart",
    });
  }, [navigation]);

  // CART ITEMS MAP
  useEffect(() => {
    if (products.length > 0 && cartItems) {
      const temp = [];
      for (const key in cartItems) {
        const product = products.find((p) => p._id === key);
        if (product) {
          temp.push({ ...product, quantity: cartItems[key] });
        }
      }
      setCartArray(temp);
    }
  }, [products, cartItems]);

  // FETCH ADDRESS
  const fetchAddress = async () => {
    try {
      const { data } = await axios.get("/api/address/get");

      if (data?.success) {
        const list = data.addresses || [];
        setAddresses(list);

        const latestId = await AsyncStorage.getItem("latest_address");

        if (latestId) {
          const found = list.find((a) => a._id === latestId);

          if (found) {
            setSelectedAddress(found);
            await AsyncStorage.setItem("selected_address", latestId);
            await AsyncStorage.removeItem("latest_address");
            return;
          }
        }

        const savedId = await AsyncStorage.getItem("selected_address");

        if (savedId) {
          const found = list.find((a) => a._id === savedId);

          if (found) {
            setSelectedAddress(found);
            return;
          }
        }

        if (list.length > 0) {
          setSelectedAddress(list[0]);
          await AsyncStorage.setItem("selected_address", list[0]._id);
        }
      }
    } catch (error) {
      Toast.show({
        type: "error",
        text1:
          error?.response?.data?.message ||
          error.message ||
          "Address fetch failed",
      });
    }
  };

  useFocusEffect(
    useCallback(() => {
      if (user) fetchAddress();
    }, [user])
  );

  // PLACE ORDER
  const placeOrder = async () => {
    if (!user) {
      return Toast.show({ type: "error", text1: "Please login first" });
    }

    if (!selectedAddress) {
      return Toast.show({
        type: "error",
        text1: "Please add/select address",
      });
    }

    if (cartArray.length === 0) {
      return Toast.show({ type: "error", text1: "Cart is empty" });
    }

    try {
      setLoading(true);

      const payload = {
        items: cartArray.map((item) => ({
          product: item._id,
          quantity: item.quantity,
        })),
        address: selectedAddress._id,
        paymentMethod: paymentOption,
      };

      const { data } = await axios.post("/api/order/cod", payload);

      if (data?.success) {
        Toast.show({
          type: "success",
          text1: "Order placed successfully 🎉",
        });

        setCartItems({});
        navigation.navigate("MyOrders");
      } else {
        Toast.show({
          type: "error",
          text1: data?.message || "Order failed",
        });
      }
    } catch (error) {
      Toast.show({
        type: "error",
        text1:
          error?.response?.data?.message ||
          error.message ||
          "Order error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>
        Shopping Cart <Text style={styles.count}>({cartCount()} items)</Text>
      </Text>

      {/* CART ITEMS */}
      <FlatList
        data={cartArray}
        keyExtractor={(item) => item._id}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <View style={styles.cartItem}>
            <View style={styles.left}>
              <Image source={{ uri: item.image[0] }} style={styles.image} />
              <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>
                  $ {item.offerPrice * item.quantity}
                </Text>
              </View>
            </View>

            <View style={styles.qtyBox}>
              <TouchableOpacity onPress={() => removeFromCart(item._id)}>
                <Text style={styles.qtyBtnText}>−</Text>
              </TouchableOpacity>

              <Text style={styles.qty}>{item.quantity}</Text>

              <TouchableOpacity onPress={() => addToCart(item._id)}>
                <Text style={styles.qtyBtnText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* SUMMARY */}
      <View style={styles.summary}>
        <Text style={styles.subHeading}>Delivery Address</Text>

        <Text style={styles.text}>
          {selectedAddress
            ? `${selectedAddress.street}, ${selectedAddress.city}, ${selectedAddress.state}`
            : "No address found"}
        </Text>

        <TouchableOpacity onPress={() => setShowAddressModal(true)}>
          <Text style={styles.link}>Change / Add Address</Text>
        </TouchableOpacity>

        <View style={styles.divider} />

        <Text style={styles.subHeading}>Payment</Text>
        <Text style={styles.text}>{paymentOption}</Text>

        <View style={styles.divider} />

        <Text style={styles.row}>Subtotal: $ {totalCartAmount()}</Text>
        <Text style={styles.row}>
          Tax (2%): $ {(totalCartAmount() * 2) / 100}
        </Text>

        <Text style={styles.total}>
          Total: $ {totalCartAmount() + (totalCartAmount() * 2) / 100}
        </Text>

        <TouchableOpacity
          style={styles.orderBtn}
          onPress={placeOrder}
          disabled={loading}
        >
          <Text style={styles.orderText}>
            {loading ? "Placing Order..." : "Place Order"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* ADDRESS MODAL */}
      <Modal visible={showAddressModal} animationType="slide">
        <View style={styles.modalContainer}>
          <Text style={styles.modalHeading}>Select Address</Text>

          <FlatList
            data={addresses}
            keyExtractor={(item) => item._id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.addressBox,
                  selectedAddress?._id === item._id &&
                    styles.selectedAddress,
                ]}
                onPress={async () => {
                  setSelectedAddress(item);
                  await AsyncStorage.setItem("selected_address", item._id);
                  setShowAddressModal(false);
                }}
              >
                <Text style={styles.addressText}>
                  {item.street}, {item.city}, {item.state}
                </Text>
              </TouchableOpacity>
            )}
          />

          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => {
              setShowAddressModal(false);
              navigation.navigate("Address");
            }}
          >
            <Text style={styles.addBtnText}>+ Add New Address</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.closeBtn}
            onPress={() => setShowAddressModal(false)}
          >
            <Text style={styles.closeText}>Close</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </ScrollView>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  container: { padding: 16 },
  heading: { fontSize: 26, fontWeight: "600", marginBottom: 16 },
  count: { fontSize: 14, color: "#6366f1" },
  cartItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    elevation: 2,
  },
  left: { flexDirection: "row", alignItems: "center", flex: 1 },
  image: { width: 70, height: 70, borderRadius: 6 },
  info: { marginLeft: 12 },
  name: { fontWeight: "600", fontSize: 16 },
  price: { marginTop: 6, fontWeight: "600" },
  qtyBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f3f4f6",
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  qtyBtnText: { fontSize: 20, fontWeight: "700", paddingHorizontal: 10 },
  qty: { fontSize: 16, fontWeight: "600" },
  summary: {
    marginTop: 24,
    backgroundColor: "#f9fafb",
    padding: 16,
    borderRadius: 10,
  },
  subHeading: { fontSize: 16, fontWeight: "600", marginBottom: 6 },
  text: { color: "#666" },
  link: { color: "#4f46e5", marginTop: 6 },
  divider: { height: 1, backgroundColor: "#ddd", marginVertical: 12 },
  row: { color: "#555", marginBottom: 6 },
  total: { fontSize: 18, fontWeight: "700", marginTop: 10 },
  orderBtn: {
    backgroundColor: "#4f46e5",
    padding: 14,
    borderRadius: 8,
    marginTop: 16,
    alignItems: "center",
  },
  orderText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  modalContainer: { flex: 1, padding: 20 },
  modalHeading: { fontSize: 22, fontWeight: "600", marginBottom: 20 },
  addressBox: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    marginBottom: 10,
  },
  selectedAddress: {
    borderColor: "#4f46e5",
    backgroundColor: "#eef2ff",
  },
  addressText: { color: "#444" },
  addBtn: {
    backgroundColor: "#4f46e5",
    padding: 14,
    borderRadius: 8,
    marginTop: 20,
    alignItems: "center",
  },
  addBtnText: { color: "#fff", fontWeight: "600" },
  closeBtn: { marginTop: 10, alignItems: "center" },
  closeText: { color: "#666" },
});