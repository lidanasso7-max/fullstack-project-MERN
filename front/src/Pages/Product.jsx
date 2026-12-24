import { useParams } from "react-router-dom";
import { useState, useContext } from "react";
import { ShopContext } from "../context/ShopContext.js";
import { Minus, Plus } from "lucide-react";
import productImageUrl from "../utils/productImageUrl.js";

export const Product = () => {
  const { addToCart, all_products , url} = useContext(ShopContext);
  const { productId } = useParams();
  const product = all_products.find((p) => p._id === productId);

  const [selectedColor, setSelectedColor] = useState("Red");
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <section className="min-h-screen flex items-center justify-center text-white bg-linear-to-r from-indigo-900 via-purple-900 to-pink-900">
        <p className="text-2xl font-bold">This product could not be found.</p>
      </section>
    );
  }
  const handleAddToCart = async () => {
    const added = await addToCart(product._id, quantity, {
      color: selectedColor,
      size: selectedSize,
    });
    if (!added) return;

    alert(
      `${product.name} added to your cart (${quantity} ${quantity === 1 ? "item" : "items"}).`,
    );
  };

  return (
    <section className="relative w-full min-h-screen bg-linear-to-r from-indigo-900 via-purple-900 to-pink-900 text-white py-24 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto bg-white/10 backdrop-blur-md rounded-3xl p-10 flex flex-col md:flex-row gap-10 shadow-2xl">
        <div className="md:w-1/2 flex items-center justify-center bg-white/5 rounded-3xl p-6">
          <img alt={product.name} src={productImageUrl(url, product.image)} className="w-64 h-64 rounded-2xl object-contain" />
        </div>
        <div className="flex-1 flex flex-col gap-6">
          <h2 className="text-4xl font-extrabold">{product.name}</h2>
          <p className="text-gray-300 text-lg">{product.description}</p>
          <p className="text-cyan-400 text-3xl font-bold">${product.price}</p>
          <p className="text-gray-200 text-lg">
            Category: {product.category}
          </p>
          <div className="">
            <h4 className="font-semibold mb-2">Color</h4>
            <div className="flex gap-4">
              {["Red", "Blue", "Green", "Black", "White"].map((color) => (
                <button
                  key={color}
                  type="button"
                  aria-label={`Select ${color} color`}
                  aria-pressed={selectedColor === color}
                  onClick={() => {
                    setSelectedColor(color);
                  }}
                  style={{backgroundColor : color.toLocaleLowerCase()}}
                  className={`w-8 h-8 rounded-full border-2 border-white transition-all  cursor-pointer ${
                    selectedColor === color ? "scale-125 border-white " : "border-none"
                  }`}
                >
                  
                </button>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Size</h4>
            <div className="flex gap-4">
              {["S", "M", "L", "XL"].map((size) => (
                <button
                  key={size}
                  type="button"
                  aria-label={`Select size ${size}`}
                  aria-pressed={selectedSize === size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2 rounded-xl border-2 cursor-pointer border-white transition-all ${selectedSize === size ? "bg-cyan-400 text-black scale-105" : "border-none hover:outline"}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <h4 className="font-semibold">Quantity</h4>
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="bg-white/20 px-3 py-1 cursor-pointer rounded-xl hover:bg-white/30 transition-all"
            >
              <Minus />
            </button>
            <span className="px-3">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="bg-white/20 px-3 py-1 rounded-xl cursor-pointer hover:bg-white/30 transition-all"
            >
              <Plus />
            </button>
          </div>
          <button
            onClick={handleAddToCart}
            className="w-full md:w-auto bg-linear-to-r cursor-pointer from-indigo-500 via-purple-500 to-pink-500 px-6 py-3 rounded-2xl font-semibold hover:opacity-90 transition-all text-white shadow-lg"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
};
