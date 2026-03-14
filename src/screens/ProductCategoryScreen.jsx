import React, { useLayoutEffect, useMemo, useState } from "react";
import { View, Text, StyleSheet, FlatList, Button } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { categories } from "../assets/assets";
import ProductCard from "../components/ProductCard";
import { useAppContext } from "../context/AppContext";

const ProductCategoryScreen = () => {
  const { products, fetchProducts } = useAppContext();
  const route = useRoute();
  const navigation = useNavigation();

  const [refreshing, setRefreshing] = useState(false);

  // safe param
  const category = route.params?.category;

  if (!category) {
    return (
      <View style={styles.emptyBox}>
        <Text style={styles.emptyText}>Category not found</Text>
      </View>
    );
  }

  const searchCategory = categories.find(
    (item) => item.path.toLowerCase() === category.toLowerCase()
  );

  // header title
  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: true,
      title: searchCategory ? searchCategory.text : "Category",
      headerTitleAlign: "center",
    });
  }, [navigation, searchCategory]);

  // filtered products
  const filteredProducts = useMemo(() => {
    return products.filter(
      (product) =>
        product.category?.toLowerCase() === category.toLowerCase()
    );
  }, [products, category]);

  // refresh function
  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchProducts();
    setRefreshing(false);
  };

  return (
    <View style={styles.container}>
      {filteredProducts.length > 0 ? (

        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => item._id.toString()}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <ProductCard product={item} />
          )}
        />

      ) : (

        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>No products found</Text>

          {/* Refresh Button */}
          <View style={{ marginTop: 14 }}>
            <Button
              title={refreshing ? "Refreshing..." : "Refresh"}
              onPress={handleRefresh}
              disabled={refreshing}
            />
          </View>
        </View>

      )}
    </View>
  );
};

export default ProductCategoryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  list: {
    paddingBottom: 40,
  },
  row: {
    justifyContent: "space-between",
    marginBottom: 12,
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