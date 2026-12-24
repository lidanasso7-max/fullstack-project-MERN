import  { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext.js";
import axios from "axios";
import { CheckCircle, XCircle, Loader2, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";
import productImageUrl from "../utils/productImageUrl.js";

export const MyOrders = () => {

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadCount, setReloadCount] = useState(0);
  const { url, token } = useContext(ShopContext);

  useEffect(() => {
    if (!token) return undefined;

    let active = true;
    const loadOrders = async () => {
      try {
        const res = await axios.post(
          `${url}/api/order/userorders`,
          {},
          { headers: { token } },
        );
        if (!res.data.success || !Array.isArray(res.data.data)) {
          throw new Error(res.data.message || "Unable to load your orders.");
        }
        if (active) setOrders(res.data.data);
      } catch (err) {
        console.error("Failed to load your order history:", err);
        if (active) {
          setError(err.response?.data?.message || err.message || "Unable to load your orders.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    loadOrders();
    return () => {
      active = false;
    };
  }, [reloadCount, url, token]);

  if (!token) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-linear-to-r from-indigo-900 via-purple-900 to-pink-900 px-6 text-center text-white">
        <p>Please <Link to="/login" className="text-cyan-300 underline">sign in</Link> to view your orders.</p>
      </section>
    );
  }

  if (loading) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-linear-to-r from-indigo-900 via-purple-900 to-pink-900 text-white px-6">
        <div className="flex flex-col items-center">
          <Loader2 className="w-20 h-20 animate-spin text-cyan-400 mb-6" />
          <h2 className="text-2xl font-semibold">Loading your orders...</h2>
          <p className="text-gray-300 mt-2">Please wait a moment.</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-linear-to-r from-indigo-900 via-purple-900 to-pink-900 px-6 text-center text-white">
        <div className="max-w-md rounded-3xl border border-white/20 bg-white/10 p-8 shadow-xl backdrop-blur-md">
          <h1 className="mb-3 text-2xl font-bold">Orders unavailable</h1>
          <p role="alert" className="mb-6 text-gray-200">{error}</p>
          <button
            type="button"
            onClick={() => {
              setLoading(true);
              setError("");
              setReloadCount((count) => count + 1);
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold hover:bg-cyan-400"
          >
            <RefreshCw className="h-4 w-4" />
            Try again
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-linear-to-r from-indigo-900 via-purple-900 to-pink-900 min-h-screen px-6 py-10">
      <h1 className="text-3xl font-bold text-white mt-10 mb-8 text-center">
        My orders
      </h1>
      {orders.length === 0 ? (
        <p className="text-center text-gray-300 text-xl">
          No orders yet. Your orders will appear here after checkout.
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {orders.map((order) => {
            const total = Number(order.amount) || 0;
            return (
              <div
                key={order._id}
                className="bg-linear-to-b from-purple-800/70 to-transparent rounded-2xl shadow-lg p-6 flex flex-col justify-between hover:scale-105 transform transition-all duration-300"
              >
                <div>
                  <h2 className="text-xl font-semibold mb-2 text-white">
                    Order #{order._id.slice(-6).toUpperCase()}
                  </h2>
                  <p className="mb-4 text-white">
                    {order.items?.length || 0} product
                    {order.items && order.items.length > 1 ? "s" : ""}
                  </p>
                  <div className="space-y-2">
                    {order.items?.map((item) => (
                      <div
                        key={`${item._id}-${item.color || ""}-${item.size || ""}`}
                        className="flex justify-between items-center border-b border-b-white/20 pb-2"
                      >
                        <div className="flex items-center gap-2">
                          {item.image && (
                            <img
                              src={productImageUrl(url, item.image)}
                              alt={item.name}
                              className="w-12 h-12 object-cover rounded"
                            />
                          )}
                          <p className="text-white">
                            {item.name} X {item.quantity || 1}
                          </p>
                          {(item.color || item.size) && (
                            <p className="text-xs text-gray-300">
                              {item.color && `Color: ${item.color}`}
                              {item.color && item.size && " · "}
                              {item.size && `Size: ${item.size}`}
                            </p>
                          )}
                        </div>
                        <p className="font-semibold text-white">
                            ${item.price * (item.quantity || 1)}
                          </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-4 flex justify-between items-center">
                  <span
                    className={`flex items-center gap-2 font-semibold ${
                      order.status === "delivered"
                        ? "text-green-500"
                        : order.status === "pending"
                          ? "text-yellow-500"
                          : "text-red-500"
                    }`}
                  >
                    {order.status === "delivered" && <CheckCircle />}
                    {order.status === "pending" && (
                      <Loader2 className="animate-spin" />
                    )}
                    {order.status === "canceled" && <XCircle />}
                    {order.status?.charAt(0).toUpperCase() +
                      order.status?.slice(1)}
                  </span>

                  <span className="font-bold text-white">Total: ${total.toFixed(2)}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
