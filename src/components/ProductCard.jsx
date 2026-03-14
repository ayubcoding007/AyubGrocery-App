import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useAppContext } from "../context/AppContext";
import { useNavigation } from "@react-navigation/native";

const ProductCard = ({ product }) => {
  const { addToCart, removeFromCart, cartItems } = useAppContext();
  const navigation = useNavigation();

  if (!product) return null;

  const quantity = cartItems?.[product?._id] || 0;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("SProduct", { id: product._id })}
      activeOpacity={0.8}
    >
      {/* Image */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: product.image[0] }} style={styles.image} />
      </View>

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.category}>{product.category}</Text>

        <Text numberOfLines={1} style={styles.name}>
          {product.name}
        </Text>

        {/* Rating */}
        <View style={styles.ratingRow}>
          {Array(5)
            .fill("")
            .map((_, i) => (
              <Text key={i} style={{ fontSize: 12, marginRight: 2 }}>
                {i < 4 ? "⭐" : "☆"}
              </Text>
            ))}
          <Text style={styles.ratingText}>(4)</Text>
        </View>

        {/* Price + Cart */}
        <View style={styles.bottomRow}>
          <Text style={styles.price}>
            ${product.offerPrice}{" "}
            <Text style={styles.oldPrice}>${product.price}</Text>
          </Text>

          {quantity === 0 ? (
            <TouchableOpacity
              style={styles.addBtn}
              onPress={() => addToCart(product?._id)}
            >
              <Text style={styles.addText}>Add</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.qtyContainer}>
              <TouchableOpacity
                onPress={() => removeFromCart(product?._id)}
                style={styles.qtyBtn}
              >
                <Text style={styles.qtyText}>-</Text>
              </TouchableOpacity>

              <Text style={styles.qtyNumber}>{quantity}</Text>

              <TouchableOpacity
                onPress={() => addToCart(product?._id)}
                style={styles.qtyBtn}
              >
                <Text style={styles.qtyText}>+</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ProductCard;

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: "rgba(107,114,128,0.2)",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "#fff",
    width: 160,
    margin: 6,
  },

  imageContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 8,
  },

  image: {
    width: 100,
    height: 100,
    resizeMode: "contain",
  },

  info: {
    marginTop: 6,
  },

  category: {
    fontSize: 12,
    color: "rgba(107,114,128,0.7)",
  },

  name: {
    fontSize: 16,
    fontWeight: "500",
    color: "#374151",
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
  },

  star: {
    marginRight: 2,
  },

  ratingText: {
    fontSize: 12,
    color: "#6B7280",
    marginLeft: 4,
  },

  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },

  price: {
    fontSize: 16,
    fontWeight: "600",
    color: "#6366F1",
  },

  oldPrice: {
    fontSize: 12,
    color: "#9CA3AF",
    textDecorationLine: "line-through",
  },

  addBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#E0E7FF",
    borderWidth: 1,
    borderColor: "#C7D2FE",
    paddingHorizontal: 10,
    height: 30,
    borderRadius: 6,
  },

  addText: {
    color: "#4F46E5",
    fontSize: 14,
    fontWeight: "500",
  },

  qtyContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E0E7FF",
    borderWidth: 1,
    borderColor: "#C7D2FE",
    borderRadius: 6,
    height: 30,
  },

  qtyBtn: {
    paddingHorizontal: 8,
    justifyContent: "center",
    alignItems: "center",
  },

  qtyText: {
    fontSize: 16,
    color: "#4F46E5",
  },

  qtyNumber: {
    width: 20,
    textAlign: "center",
    fontSize: 14,
    fontWeight: "500",
  },
});
