import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { categories } from "../assets/assets";

const Category = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Categories</Text>

      <FlatList
        data={categories}
        keyExtractor={(item) => item.path}
        numColumns={3}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.card, { backgroundColor: item.bgColor }]}
            onPress={() =>
              navigation.navigate("ProductCategory", {
                category: item.path.toLowerCase(),
              })
            }
          >
            <Image source={item.image} style={styles.image} />
            <Text style={styles.text}>{item.text}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default Category;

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
  card: {
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 16,
    paddingHorizontal: 10,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: 70,
    height: 70,
    resizeMode: "contain",
    marginBottom: 6,
  },
  text: {
    fontSize: 14,
    fontWeight: "500",
  },
});
