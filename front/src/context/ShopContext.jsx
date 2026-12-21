import { createContext, useEffect, useState } from "react";
import { all_products } from "../assets/data";
import axios from "axios";

// create context [ShopContext]
export const ShopContext = createContext();

// provider component
const ShopContextProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState({});
    const url = "http://localhost:4000";
    const [allProducts] = useState(all_products);
    const [token, setToken] = useState("");
    const [products, setProducts] = useState([])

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
    const addToCart = async (id , quantity = 1) => {
        const productId = id.toString()
        setCartItems((prev) => ({
            ...prev,
            [id]: prev[id] ? prev[id] + quantity : quantity
        }));
        if(token){
            await axios.post(`${url}/api/cart/add`, { id, quantity }, { headers: { token } });
        }
    };

    // remove function
    const removeFromCart = async (id, removeAll = false) => {
        setCartItems((prev) => {
            const updated = { ...prev };
            if (removeAll || updated[id] === 1) delete updated[id];
            else updated[id]--;
            return updated;
        });

        if(token){
            try{
                await axios.post(`${url}/api/cart/remove`, { id, removeAll }, { headers: { token } });
            }catch(err){
            console.log(err)
        }
        }
    };

    const clearCart = async()=>{
        if(!token) console.log("Error")
            try{
                await axios.post(`${url}/api/cart/clear`, {}, { headers: { token } });
                setCartItems({})
            }catch(err){
                console.log(err)
            }
    }

    // the total of cart amount
    const getTotalCartAmount = () => {
        return Object.entries(cartItems).reduce((total, [id, qty]) => {
            const product = products.find((item) => item._id === id);
            return total + (product ? product.price * qty : 0);
        }, 0);
    };

    const fetchProductList = async () => {
        try{
            const res = await axios.get(`${url}/api/product/list`)
            setProducts(res.data.data || [])
        }
        catch(err){
            console.log(err)
            setProducts(all_products)
        }
    }

    const loadCartData = async(token)=>{
        const res = await axios.post(`${url}/api/cart/get`, {}, { headers: { token } });
        if (res.data.success) setCartItems(res.data.cartData || {});
    }

    useEffect(()=>{
        async function loadData(params){
            await fetchProductList()
            if(localStorage.getItem("token")){
                setToken(localStorage.getItem("token"))
                await loadCartData(localStorage.getItem("token"))
            }
        }
        loadData()
    },[])

    const value = {
        all_products: products,
        cartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        token,
        url,
        setToken,
        clearCart,
        setCartItems
    };

    return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export default ShopContextProvider