import { useCallback, useEffect, useState } from "react";
import { all_products } from "../assets/data";
import axios from "axios";
import { ShopContext } from "./ShopContext.js";
import { createCartItemKey, parseCartItemKey } from "../utils/cartItemKey.js";

const VITE_API_URL = (
  import.meta.env.VITE_API_URL || "https://mern-store-backend-pi.vercel.app"
).replace(/\/+$/, "");

const loadSavedCart = () => {
  try {
    const savedCart = JSON.parse(localStorage.getItem("cartItems") || "{}");
    return savedCart && typeof savedCart === "object" && !Array.isArray(savedCart)
      ? savedCart
      : {};
  } catch (err) {
    console.error("Failed to restore the saved cart:", err);
    localStorage.removeItem("cartItems");
    return {};
  }
};

const ShopContextProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(loadSavedCart);
  const [token, setToken] = useState(() => localStorage.getItem("token") || "");
  const [products, setProducts] = useState(all_products);

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    let active = true;
    const loadProducts = async () => {
      try {
        const res = await axios.get(`${VITE_API_URL}/api/product/list`);
        if (!res.data.success || !Array.isArray(res.data.data)) {
          throw new Error(res.data.message || "Invalid product response");
        }
        if (active) setProducts(res.data.data);
      } catch (err) {
        console.error("Failed to load the product catalog:", err);
        if (active) setProducts(all_products);
      }
    };
    loadProducts();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!token) return undefined;

    let active = true;
    const loadCart = async () => {
      try {
        const res = await axios.get(
          `${VITE_API_URL}/api/cart/get`,
          { headers: { token } },
        );
        if (active && res.data.success) {
          setCartItems(res.data.cartData || {});
        }
      } catch (err) {
        console.error("Failed to load the saved cart:", err);
      }
    };

    loadCart();
    return () => {
      active = false;
    };
  }, [token]);

  const addToCart = async (id, quantity = 1, variant = {}) => {
    const itemId = String(id);
    const color = variant.color || "";
    const size = variant.size || "";
    const cartItemKey = createCartItemKey(itemId, { color, size });
    if (token) {
      try {
        const res = await axios.post(
          `${VITE_API_URL}/api/cart/add`,
          { id: itemId, quantity, color, size },
          { headers: { token } },
        );
        if (!res.data.success) throw new Error(res.data.message || "Cart update failed");
        setCartItems(res.data.cartData || {});
        return true;
      } catch (err) {
        console.error("Failed to add item to cart:", err);
        alert(err.response?.data?.message || err.message || "Unable to add this item to your cart. Please try again.");
        return false;
      }
    }

    setCartItems((prev) => ({
      ...prev,
      [cartItemKey]: (prev[cartItemKey] || 0) + quantity,
    }));
    return true;
  };

  const removeFromCart = async (id, removeAll = false, variant = {}) => {
    const itemId = String(id);
    const color = variant.color || "";
    const size = variant.size || "";
    const cartItemKey = createCartItemKey(itemId, { color, size });
    if (token) {
      try {
        const res = await axios.post(
          `${VITE_API_URL}/api/cart/remove`,
          { id: itemId, removeAll, color, size },
          { headers: { token } },
        );
        if (!res.data.success) throw new Error(res.data.message || "Cart update failed");
        setCartItems(res.data.cartData || {});
      } catch (err) {
        console.error("Failed to remove item from cart:", err);
        alert(err.response?.data?.message || "Unable to remove this item from your cart. Please try again.");
      }
      return;
    }

    setCartItems((prev) => {
      const updated = { ...prev };
      if (!updated[cartItemKey]) return updated;
      if (removeAll || updated[cartItemKey] <= 1) delete updated[cartItemKey];
      else updated[cartItemKey] -= 1;
      return updated;
    });
  };

  const clearCart = useCallback(async () => {
    setCartItems({});
    if (!token) return;

    try {
      const res = await axios.post(
        `${VITE_API_URL}/api/cart/clear`,
        {},
        { headers: { token } },
      );
      if (!res.data.success) {
        console.error(res.data.message || "Failed to clear the saved cart.");
      }
    } catch (err) {
      console.error("Failed to clear the saved cart:", err);
    }
  }, [token]);

  const getTotalCartAmount = useCallback(
    () =>
      Object.entries(cartItems).reduce((total, [key, quantity]) => {
        const { productId } = parseCartItemKey(key);
        const product = products.find((item) => String(item._id) === productId);
        return total + (product ? Number(product.price) * quantity : 0);
      }, 0),
    [cartItems, products],
  );

  const value = {
    all_products: products,
    cartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    token,
    url: VITE_API_URL,
    setToken,
    clearCart,
    setCartItems,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export default ShopContextProvider;
