import { useState, useEffect } from "react";
import { Trash2 } from "lucide-react";
import axios from "axios";
import { API_URL } from "../config/api";

const List = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const fetchProducts = async () => {
      setLoading(true)
      try {
        const res = await axios.get(`${API_URL}/api/product/list`);
        if (active) setProducts(res.data.success ? res.data.data : []);
      } catch (err) {
        console.error("Failed to load products:", err);
        if (active) setProducts([]);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchProducts();
    return () => {
      active = false;
    };
  }, [API_URL]);

  const handleDelete = async (id) => {
    try {
      const res = await axios.post(
        `${API_URL}/api/product/remove`,
        { id },
        { headers: { token: localStorage.getItem("adminToken") } },
      );
      if (res.data.success) {
        setProducts((prev) => prev.filter((product) => product._id !== id));
      } else {
        alert(res.data.message || "Unable to delete the product. Please try again.");
      }
    } catch (err) {
      console.error("Failed to delete product:", err);
      alert(err.response?.data?.message || "Unable to delete the product. Please try again.");
    }
  };
  
  return (
    <section className="relative w-full md:ml-64 md:w-[calc(100%_-_16rem)] min-h-screen bg-linear-to-r from-indigo-900 via-purple-800 to-pink-900 text-white py-24 px-6 sm:px-10">
      <div className="relative z-10 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">
          Products
        </h2>
        {loading ? (
          <p className="text-center text-gray-300">Loading products...</p>
        ) : products.length === 0 ? (
          <p className="text-center text-gray-300">No products found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product._id}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 flex flex-col justify-between shadow-lg"
            >
              <img
                src={`${API_URL}/images/${encodeURIComponent(product.image)}`}
                alt={product.name}
                className="w-full h-48 object-contain mb-4 rounded-xl"
              />
              <h3 className="text-lg font-semibold">{product.name}</h3>
              <p className="text-gray-400 text-sm mb-2 truncate">
                {product.description}
              </p>
              <p className="text-cyan-300 font-bold mb-2">${product.price}</p>
              <p className="text-gray-200 mb-4">{product.category}</p>

              <button onClick={()=>handleDelete(product._id)} className="flex items-center justify-center gap-2 bg-red-500 px-4 py-2 rounded-xl text-white font-semibold hover:bg-red-600 transition-all">
                <Trash2 className="w-4 h-4" /> Delete product
              </button>
            </div>
          ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default List;
