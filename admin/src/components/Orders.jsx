import axios from "axios";
import { Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { API_URL } from "../config/api";

const Orders = () => {
  const API_URL = "http://localhost:4000";
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const updateStatus = async (orderId, newStatus) => {
    try {
      const res = await axios.post(`${API_URL}/api/order/status`, {
        orderId,
        status: newStatus,
      },
    { headers: { token: localStorage.getItem("adminToken") } });
      if (res.data.success) {
        setOrders((prev) =>
          prev.map((order) =>
            order._id === orderId ? { ...order, status: newStatus } : order,
          ),
        );
      } else {
        toast.error(res.data.message || "Unable to update the order status. Please try again.");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to update the order status. Please try again.");
    }
  };
  
  useEffect(() => {
    let active = true;
    const loadOrders = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/order/list`, {
          headers: { token: localStorage.getItem("adminToken") },
        });
        if (active) {
          setOrders(res.data.success ? res.data.data : []);
          if (!res.data.success) toast.error(res.data.message || "Unable to load orders. Please try again.");
        }
      } catch (err) {
        console.error("Failed to load orders:", err);
        if (active) toast.error(err.response?.data?.message || "Unable to load orders. Please try again.");
      } finally {
        if (active) setLoading(false);
      }
    };
    loadOrders();
    return () => {
      active = false;
    };
  }, [API_URL]);

  if (loading) {
    return (
      <section className="min-h-screen md:ml-64 md:w-[calc(100%_-_16rem)] flex items-center justify-center bg-linear-to-r from-indigo-900 via-purple-800 to-pink-900 text-white px-6">
        <div className="flex flex-col items-center">
          <Loader2 className="w-20 h-20 animate-spin text-cyan-400 mb-6" />
          <h2 className="text-2xl font-semibold">Loading orders...</h2>
        </div>
      </section>
    );
  }

  return (
    <section className="relative w-full md:ml-64 md:w-[calc(100%_-_16rem)] min-h-screen bg-linear-to-r from-indigo-900 via-purple-900 to-pink-900 text-white py-24 px-6 sm:px-10">
      {orders.length === 0 ? (
        <p className="text-center text-gray-300 text-xl">No orders to display.</p>
      ) : (
        <div className="grid reverse gap-6 md:grid-cols-1 lg:grid-cols-2">
          {orders.map((order) => {
            const total =
              order.items?.reduce(
                (sum, item) => sum + item.price * (item.quantity || 1),
                0
              ) || 0;
            return (
              <div
                key={order._id}
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 flex flex-col justify-between shadow-lg hover:scale-[1.02] transform transition-all duration-300 w-full"
              >
                <div>
                  <h2 className="text-lg font-semibold text-gray-200 mb-2">
                    Order #{order._id.slice(-6).toUpperCase()}
                  </h2>
                  <p className="text-gray-200 mb-1">
                    <span className="font-semibold">Customer:</span>{" "}
                    {order.userId?.name || "Customer unavailable"}
                  </p>
                  <p className="text-gray-200 mb-2 text-sm">
                    <span className="font-semibold">Address:</span>{" "}
                    {order.address
                      ? `${order.address.name}, ${order.address.address}, ${order.address.city}, ${order.address.phone}`
                      : "No address provided"}
                  </p>
                  <p className="text-gray-300 text-sm mb-3">
                    {order.items?.length || 0} product{order.items?.length === 1 ? "" : "s"}
                  </p>
                  <div className="space-y-1">
                    {order.items?.map((item) => (
                      <div
                        key={`${item._id}-${item.color || ""}-${item.size || ""}`}
                        className="flex justify-between items-center border-b border-white/20 pb-1"
                      >
                        <div className="flex items-center gap-2">
                          {item.image && (
                            <img
                              src={`${API_URL}/images/${encodeURIComponent(item.image)}`}
                              alt={item.name}
                              className="w-10 h-10 object-cover rounded"
                            />
                          )}
                          <p className="text-gray-200 text-sm">
                            {item.name} x {item.quantity || 1}
                          </p>
                          {(item.color || item.size) && (
                            <p className="text-gray-400 text-xs">
                              {item.color && `Color: ${item.color}`}
                              {item.color && item.size && " · "}
                              {item.size && `Size: ${item.size}`}
                            </p>
                          )}
                        </div>
                        <p className="font-semibold text-gray-100 text-sm">
                          ${item.price * (item.quantity || 1)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-3 flex justify-between items-center">
                  <select
                    value={order.status}
                    onChange={(e) => updateStatus(order._id, e.target.value)}
                    className="border rounded-lg px-2 py-1 text-gray-800 font-semibold cursor-pointer text-sm"
                  >
                    <option value="pending">Pending</option>
                    <option value="on the way">On the way</option>
                    <option value="delivered">Delivered</option>
                  </select>
                  <span className="font-bold text-gray-100 text-sm">
                    Total: ${total.toFixed(2)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default Orders;
