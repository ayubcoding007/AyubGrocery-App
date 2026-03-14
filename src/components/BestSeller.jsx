import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import ProductCard from "../components/ProductCard";
import { useAppContext } from "../context/AppContext";

const BestSeller = () => {
  const { products } = useAppContext();

  if (!products || products.length === 0) {
    return null;
  }

  const bestProducts = products
    .filter((product) => product.inStock)
    .slice(0, 5);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Best Sellers</Text>

      <FlatList
        data={bestProducts}
        keyExtractor={(item) => item._id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => <ProductCard product={item} />}
        contentContainerStyle={styles.listContainer}
        scrollEnabled={false}
      />
    </View>
  );
};

export default BestSeller;

const styles = StyleSheet.create({
  container: {
    marginTop: 40,
    paddingHorizontal: 12,
  },
  heading: {
    fontSize: 22,
    fontWeight: "600",
  },
  listContainer: {
    marginTop: 16,
  },
  row: {
    justifyContent: "space-between",
    marginBottom: 12,
  },
});
