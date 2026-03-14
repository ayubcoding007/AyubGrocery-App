import React, { useState } from "react";
import { FlatList, RefreshControl } from "react-native";
import Banner from "../components/Banner";
import Category from "../components/Category";
import BestSeller from "../components/BestSeller";
import NewsLetter from "../components/NewsLetter";
import { useAppContext } from "../context/AppContext";

const HomeScreen = () => {

  const { fetchProducts } = useAppContext();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchProducts(); // context API call
    setRefreshing(false);
  };

  const data = [{}];

  return (
    <FlatList
      data={data}
      renderItem={null}
      keyExtractor={() => "home"}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
        />
      }
      ListHeaderComponent={
        <>
          <Banner />
          <Category />
          <BestSeller />
          <NewsLetter />
        </>
      }
    />
  );
};

export default HomeScreen;

