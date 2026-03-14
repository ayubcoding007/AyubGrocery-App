import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

import Config from "react-native-config";


/* ================= AXIOS INSTANCE ================= */

/* without config */

// const api = axios.create({
//   baseURL: "your backend url",
//   timeout: 15000,
// });

/* using config */

const api = axios.create({
  baseURL: Config.API_URL,
  timeout: 15000,
});

/* ===== INTERCEPTOR: AUTO TOKEN ATTACH ===== */
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
    config.headers["x-mobile-app"] = "true";
  } else {
    delete config.headers.Authorization;
  }

  return config;
});

/* ================================================= */

export const AppContext = createContext(null);

export const AppContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  /* USER BASED CART KEY */
  const cartKey = user ? `cart_${user._id}` : "cart_guest";

  /* ================= LOAD USER CART ================= */
  useEffect(() => {
    const loadUserCart = async () => {
      try {
        const savedCart = await AsyncStorage.getItem(cartKey);
        setCartItems(savedCart ? JSON.parse(savedCart) : {});
      } catch {
        setCartItems({});
      }
    };

    loadUserCart();
  }, [cartKey]);

  /* ================= SAVE USER CART ================= */
  useEffect(() => {
    AsyncStorage.setItem(cartKey, JSON.stringify(cartItems));
  }, [cartItems, cartKey]);

  /* ================= USER AUTH ================= */
  const fetchUser = async () => {
    try {
      // ✅ 1. check logout flag first
      const isLoggedOut = await AsyncStorage.getItem("isLoggedOut");

      if (isLoggedOut === "true") {
        setUser(null);
        setCartItems({});
        return;
      }

      // 2. then try auto-login with token
      const { data } = await api.get("/api/user/is-auth");

      if (data?.success && data?.user) {
        setUser(data.user);
      } else {
        setUser(null);
        setCartItems({});
      }
    } catch {
      setUser(null);
      setCartItems({});
    }
  };

  /* ================= PRODUCTS ================= */
  const fetchProducts = async () => {
    try {
      const { data } = await api.get("/api/product/list");
      if (data?.success) {
        setProducts(data.products);
      }
    } catch (error) {
      Alert.alert(
        "Error",
        error?.response?.data?.message || "Products load failed"
      );
    }
  };

  /* ================= CART FUNCTIONS ================= */
  const addToCart = (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1,
    }));
  };

  const updateCartItem = (itemId, quantity) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: quantity,
    }));
  };

  const removeFromCart = (itemId) => {
    setCartItems((prev) => {
      if (!prev[itemId]) return prev;

      const copy = { ...prev };

      copy[itemId] === 1
        ? delete copy[itemId]
        : (copy[itemId] -= 1);

      return copy;
    });
  };

  const cartCount = () =>
    Object.values(cartItems).reduce((a, b) => a + b, 0);

  const totalCartAmount = () => {
    let total = 0;

    for (const id in cartItems) {
      const product = products.find((p) => p._id === id);

      if (product) {
        total += cartItems[id] * product.offerPrice;
      }
    }

    return Math.floor(total * 100) / 100;
  };

  /* ================= SERVER CART SYNC ================= */
  useEffect(() => {
    if (!user) return;

    api.post("/api/cart/update", { cartItems }).catch(() => {});
  }, [cartItems, user]);

  /* ================= INITIAL LOAD ================= */
  useEffect(() => {
    const init = async () => {
      await fetchUser();
      await fetchProducts();
      setLoading(false);
    };

    init();
  }, []);

  /* ================= LOGOUT ================= */
  const logout = async () => {
    // logout 
    await AsyncStorage.setItem("isLoggedOut", "true");

    setUser(null);
    setCartItems({});
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        products,
        cartItems,
        setCartItems,   
        addToCart,
        updateCartItem,
        removeFromCart,
        cartCount,
        totalCartAmount,
        searchQuery,
        setSearchQuery,
        axios: api,
        fetchProducts,
        loading,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);