import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  ScrollView,
  Button,
} from "react-native";
import { useEffect, useState } from "react";
import { useRoute, useNavigation } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAppContext } from "../context/AppContext";
import ProductCard from "../components/ProductCard";

const SingleProductScreen = () => {
  const {
    products,
    cartItems,
    addToCart,
    removeFromCart,
    fetchProducts,
  } = useAppContext();

  const route = useRoute();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const { id } = route.params || {};
  const product = products.find((p) => p._id === id);

  const [thumbnail, setThumbnail] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const quantity = cartItems[id] || 0;

  useEffect(() => {
    if (!product) return;

    setThumbnail(product.image[0]);

    navigation.setOptions({
      title: product.name,
    });

    const related = products.filter(
      (p) => p.category === product.category && p._id !== product._id
    );

    setRelatedProducts(related.slice(0, 5));
  }, [product, products, navigation]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchProducts();
    setRefreshing(false);
  };

  if (!product) {
    return (
      <View style={styles.emptyBox}>
        <Text style={styles.emptyText}>Product not found</Text>

        <View style={{ marginTop: 14 }}>
          <Button
            title={refreshing ? "Refreshing..." : "Refresh"}
            onPress={handleRefresh}
            disabled={refreshing}
          />
        </View>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{
        paddingBottom: insets.bottom + 16,
      }}
    >
      <View style={styles.imageSection}>
        <View style={styles.thumbnailColumn}>
          {product.image.map((img, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => setThumbnail(img)}
              style={styles.thumbnailBox}
            >
              <Image source={{ uri: img }} style={styles.thumbnail} />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.mainImageBox}>
          <Image source={{ uri: thumbnail }} style={styles.mainImage} />
        </View>
      </View>

      <Text style={styles.title}>{product.name}</Text>

      <View style={styles.ratingRow}>
        {Array(5)
          .fill("")
          .map((_, i) => (
            <Text key={i} style={{ fontSize: 14 }}>
              {i < 4 ? "⭐" : "☆"}
            </Text>
          ))}
        <Text style={styles.ratingText}>(4)</Text>
      </View>

      <Text style={styles.priceStrike}>MRP: ${product.price}</Text>
      <Text style={styles.price}>${product.offerPrice}</Text>
      <Text style={styles.taxText}>(inclusive of all taxes)</Text>

      <View style={styles.actionRow}>
        {quantity === 0 ? (
          <TouchableOpacity
            style={styles.addCartBtn}
            onPress={() => addToCart(product._id)}
          >
            <Text style={styles.addCartText}>Add to Cart</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.qtyContainer}>
            <TouchableOpacity
              style={styles.qtyAction}
              onPress={() => removeFromCart(product._id)}
            >
              <Text style={styles.qtyText}>−</Text>
            </TouchableOpacity>

            <Text style={styles.qtyValue}>{quantity}</Text>

            <TouchableOpacity
              style={styles.qtyAction}
              onPress={() => addToCart(product._id)}
            >
              <Text style={styles.qtyText}>+</Text>
            </TouchableOpacity>
          </View>
        )}

        <TouchableOpacity
          style={styles.buyBtn}
          onPress={() => {
            if (quantity === 0) {
              addToCart(product._id);
            }
            navigation.navigate("Main", { screen: "Cart" });
          }}
        >
          <Text style={styles.buyText}>Buy Now</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>About Product</Text>

      {product.description.map((item, index) => (
        <Text key={index} style={styles.descText}>
          • {item}
        </Text>
      ))}

      <View style={styles.relatedHeader}>
        <Text style={styles.relatedTitle}>Related Products</Text>

        <TouchableOpacity
          onPress={() => navigation.navigate("Main", { screen: "Products" })}
        >
          <Text style={styles.seeMoreInline}>See More</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={relatedProducts}
        horizontal
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => <ProductCard product={item} />}
        showsHorizontalScrollIndicator={false}
      />
    </ScrollView>
  );
};

export default SingleProductScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },

  imageSection: { flexDirection: "row", marginBottom: 20 },
  thumbnailColumn: { marginRight: 10 },
  thumbnailBox: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
    marginBottom: 8,
    padding: 4,
  },
  thumbnail: { width: 60, height: 60 },
  mainImageBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 10,
  },
  mainImage: { width: "100%", height: 260 },

  title: { fontSize: 26, fontWeight: "600", marginVertical: 10 },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },

  ratingText: {
    marginLeft: 6,
    color: "#6B7280",
    fontSize: 12,
  },

  priceStrike: { textDecorationLine: "line-through", color: "#888" },
  price: { fontSize: 22, fontWeight: "600" },
  taxText: { color: "#777", marginBottom: 16 },

  actionRow: {
    flexDirection: "row",
    gap: 10,
    marginVertical: 16,
  },

  addCartBtn: {
    flex: 1,
    padding: 14,
    backgroundColor: "#e5e7eb",
    borderRadius: 6,
    alignItems: "center",
  },

  addCartText: { fontWeight: "600" },

  qtyContainer: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#e5e7eb",
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
  },

  qtyAction: { padding: 8 },
  qtyText: { fontSize: 22, fontWeight: "600" },
  qtyValue: { fontSize: 18, fontWeight: "600" },

  buyBtn: {
    flex: 1,
    padding: 14,
    backgroundColor: "#4f46e5",
    borderRadius: 6,
    alignItems: "center",
  },

  buyText: { color: "#fff", fontWeight: "600" },

  sectionTitle: { fontSize: 18, fontWeight: "600", marginTop: 20 },
  descText: { color: "#555", marginBottom: 4 },

  relatedHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 20,
  },

  relatedTitle: { fontSize: 22, fontWeight: "600" },

  seeMoreInline: {
    color: "#4f46e5",
    fontWeight: "600",
  },

  emptyBox: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  emptyText: {
    fontSize: 22,
    fontWeight: "500",
  },
});