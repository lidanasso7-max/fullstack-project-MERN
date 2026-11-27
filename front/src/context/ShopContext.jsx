import { createContext, useEffect, useState } from "react";
import { all_products } from "../assets/data";

// create context [ShopContext]
export const ShopContext = createContext();

// provider component
const ShopContextProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState({});
    const [allProducts] = useState(all_products);
    const [token, setToken] = useState("");

    useEffect(() => {
        const savedCart = localStorage.getItem("cartItems");
        if (savedCart) {
            setCartItems(JSON.parse(savedCart));
        }

        const savedToken = localStorage.getItem("token");
        if (savedToken) {
            setToken(savedToken);
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }, [cartItems]);

    // add to cart function
    const addToCart = (id , quantity =1) => {
        setCartItems((prev) => ({
            ...prev,
            [id]: prev[id] ? prev[id] + quantity : quantity
        }));
    };

    // remove function
    const removeFromCart = (id, removeAll = false) => {
        setCartItems((prev) => {
            const updated = { ...prev };
            if (removeAll || updated[id] === 1) delete updated[id];
            else updated[id]--;
            return updated;
        });
    };

    // the total of cart amount
    const getTotalCartAmount = () => {
        return Object.entries(cartItems).reduce((total, [id, qty]) => {
            const product = allProducts.find((item) => item._id === id);
            return total + (product ? product.price * qty : 0);
        }, 0);
    };

    const value = {
        all_products: allProducts,
        cartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        token,
        setToken
    };

    return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export default ShopContextProvider;