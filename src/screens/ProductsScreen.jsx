import { View, Text, StyleSheet, FlatList, Button } from "react-native";
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { useAppContext } from "../context/AppContext";

const ProductsScreen = () => {
  const appContext = useAppContext();

  const products = appContext?.products || [];
  const searchQuery = appContext?.searchQuery || "";
  const fetchProducts = appContext?.fetchProducts;

  const [filteredProducts, setFilteredProducts] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (searchQuery.length > 0) {
      setFilteredProducts(
        products.filter((product) =>
          product.name?.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    } else {
      setFilteredProducts(products);
    }
  }, [products, searchQuery]);

  const inStockProducts = filteredProducts.filter(
    (product) => product?.inStock
  );

  const handleRefresh = async () => {
    if (!fetchProducts) return;
    setRefreshing(true);
    await fetchProducts();
    setRefreshing(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>All Products</Text>

      <FlatList
        data={inStockProducts}
        keyExtractor={(item, index) => index.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <ProductCard product={item} />}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>No products found</Text>

            {/* 🔄 Refresh Button */}
            <View style={{ marginTop: 12 }}>
              <Button
                title={refreshing ? "Refreshing..." : "Refresh"}
                onPress={handleRefresh}
                disabled={refreshing}
              />
            </View>
          </View>
        }
      />
    </View>
  );
};

export default ProductsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    marginTop: 12,
  },
  heading: {
    fontSize: 28,
    fontWeight: "600",
    marginBottom: 16,
  },
  list: {
    paddingBottom: 40,
  },
  row: {
    justifyContent: "space-between",
    marginBottom: 12,
  },
  emptyBox: {
    marginTop: 40,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 20,
    fontWeight: "500",
  },
});