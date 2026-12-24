import { useContext } from "react";
import { ShopContext } from "../context/ShopContext.js";
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import productImageUrl from "../utils/productImageUrl.js";
import { parseCartItemKey } from "../utils/cartItemKey.js";

export const Cart = () => {
  const {
    cartItems,
    all_products,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    url
  } = useContext(ShopContext);

  const navigate = useNavigate();

  const total = getTotalCartAmount();

  const cartProducts = Object.entries(cartItems).map(([key, quantity]) => {
    const { productId, color, size } = parseCartItemKey(key);
    const product = all_products.find((p) => p._id.toString() === productId);
    if(!product) return null
    return { ...product, cartKey: key, color, size, quantity };
  }).filter(Boolean);

  return (
    <section className="relative w-full min-h-screen bg-linear-to-r from-indigo-900 via-purple-900 to-pink-950 text-white py-24 px-6 sm:px-10">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm pointer-events-none">
      </div>
      <div className="relative z-10 max-w-6xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-semibold mb-12 text-center">
          Your cart
        </h2>
        {cartProducts.length === 0 ? (
          <div className="flex flex-col justify-center items-center  text-gray-300 mt-20 space-y-6">
            <span className="flex items-center gap-3">
              <ShoppingBag />
              <p className="text-xl">Your cart is empty.</p>
            </span>
            <button
              onClick={() => navigate("/")}
              className="bg-linear-to-r cursor-pointer from-cyan-500 to-blue-500 py-3 rounded-2xl text-white hover:opacity-90 transition-all"
            >
              <span className="p-3">Start shopping</span>
            </button>
          </div>
        ) : (
          <div className="space-y-6 mb-12">
            {cartProducts.map((item) => (
              <div
                key={item.cartKey}
                className="flex flex-col sm:flex-row items-center justify-center bg-white/10 border border-white/20 backdrop-blur-md p-6 rounded-3xl shadow-lg hover:shadow-cyan-400/30 transition-all"
              >
                <div className="flex items-center justify-around gap-6">
                  <img
                    src={productImageUrl(url, item.image)}
                    className="w-24 h-24 object-contain rounded-xl"
                  />

                  <div>
                    <h3 className="text-xl font-semibold">{item.name}</h3>
                    <p className="text-gray-300 text-sm mt-1 line-clamp-1">
                      {item.description}
                    </p>
                    {(item.color || item.size) && (
                      <p className="text-gray-300 text-sm mt-1">
                        {item.color && `Color: ${item.color}`}
                        {item.color && item.size && " · "}
                        {item.size && `Size: ${item.size}`}
                      </p>
                    )}
                    <p className="text-cyan-400 text-lg font-bold mt-2">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 mt-6 sm:mt-10">
                    <button
                      type="button"
                      aria-label={`Remove one ${item.name} from your cart`}
                      onClick={() => removeFromCart(item._id, false, item)}
                      className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-all cursor-pointer"
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    <span className="text-lg font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label={`Add one ${item.name} to your cart`}
                      onClick={() => addToCart(item._id, 1, item)}
                      className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition-all cursor-pointer"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Remove ${item.name} from your cart`}
                      onClick={() => removeFromCart(item._id, true, item)}
                      className="bg-red-500/70 p-2 rounded-full hover:bg-red-600 transition-all ml-4 cursor-pointer"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
            <div className="bg-white/10 border border-white/20 backdrop-blur-md p-8 rounded-3xl shadow-xl flex flex-col sm:flex-row justify-between items-center gap-6">
              <div className="text-2xl font-bold">
                Subtotal:{" "}
                <span className="text-cyan-400 ml-3">${total.toFixed(2)}</span>
              </div>
              <button
                onClick={() => {
                  navigate("/order");
                }}
                className="flex items-center gap-1 bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl font-semibold hover:opacity-90 transition-all text-white shadow-lg cursor-pointer"
              >
                <ShoppingBag className="w-8 h-7 pl-3" />
                <h3 className="p-3">Proceed to checkout</h3>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
