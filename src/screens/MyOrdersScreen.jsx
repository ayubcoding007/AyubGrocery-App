import { useContext, useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Alert,
} from "react-native";
import { AppContext } from "../context/AppContext";

const MyOrdersScreen = () => {
  const [myOrders, setMyOrders] = useState([]);
  const { axios, user } = useContext(AppContext);

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get("/api/order/user");
      if (data.success) {
        setMyOrders(data.orders);
      } else {
        Alert.alert("Error", data.message);
      }
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  useEffect(() => {
    if (user) {
      fetchOrders();
    }
  }, [user]);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>My Orders</Text>

      {myOrders.map((order, index) => (
        <View key={index} style={styles.orderBox}>
          <View style={styles.orderHeader}>
            <Text>OrderId: {order._id}</Text>
            <Text>Payment: {order.paymentType}</Text>
            <Text>Total: ${order.amount}</Text>
          </View>

          {order.items.map((item, i) => (
            <View
              key={i}
              style={[
                styles.itemBox,
                order.items.length !== i + 1 && styles.borderBottom,
              ]}
            >
              <View style={styles.itemLeft}>
                <Image
                  source={{ uri: item.product.image[0] }}
                  style={styles.image}
                />

                <View style={styles.itemInfo}>
                  <Text style={styles.productName}>
                    {item.product.name}
                  </Text>
                  <Text>{item.product.category}</Text>
                </View>
              </View>

              <View style={styles.itemRight}>
                <Text>Qty: {item.quantity || 1}</Text>
                <Text>Status: {order.status}</Text>
                <Text>
                  Date:{" "}
                  {new Date(order.createdAt).toLocaleString()}
                </Text>
              </View>

              <Text style={styles.amount}>
                ${item.product.offerPrice * item.quantity}
              </Text>
            </View>
          ))}
        </View>
      ))}
    </ScrollView>
  );
};

export default MyOrdersScreen;
const styles = StyleSheet.create({
  container: {
    padding: 16,
    marginTop: 12,
  },
  heading: {
    fontSize: 24,
    fontWeight: "600",
    marginBottom: 16,
  },
  orderBox: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 10,
    padding: 12,
    marginBottom: 20,
  },
  orderHeader: {
    marginBottom: 12,
    gap: 4,
  },
  itemBox: {
    paddingVertical: 12,
  },
  borderBottom: {
    borderBottomWidth: 1,
    borderBottomColor: "#d1d5db",
  },
  itemLeft: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  image: {
    width: 64,
    height: 64,
    borderRadius: 8,
  },
  itemInfo: {
    marginLeft: 12,
  },
  productName: {
    fontSize: 18,
    fontWeight: "500",
  },
  itemRight: {
    marginBottom: 6,
  },
  amount: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 4,
  },
});
