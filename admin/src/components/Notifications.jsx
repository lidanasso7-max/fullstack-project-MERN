import { useState, useEffect } from "react";
import axios from "axios";
import { Bell, Trash2, CheckCircle } from "lucide-react";
import toast from "react-hot-toast";
import { API_URL } from "../config/api";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const deleteNotification = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/notifications/delete/${id}`, {
        headers: { token: localStorage.getItem("adminToken") },
      });
      setNotifications((prev) => prev.filter((n) => n._id !== id));
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to delete the notification. Please try again.");
    }
  };

  const clearAll = async () => {
    try {
      await axios.delete(`${API_URL}/api/notifications/clear`, {
        headers: { token: localStorage.getItem("adminToken") },
      });
      setNotifications([]);
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to clear notifications. Please try again.");
    }
  };

  const markAsRead = async (id) => {
    try {
      await axios.patch(
        `${API_URL}/api/notifications/read/${id}`,
        {},
        { headers: { token: localStorage.getItem("adminToken") } },
      );
      setNotifications((prev) =>
        prev.map((n) => (n._id === id ? { ...n, isRead: true } : n)),
      );
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to mark the notification as read. Please try again.");
    }
  };

  useEffect(() => {
    let active = true;
    const loadNotifications = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/notifications/list`, {
          headers: { token: localStorage.getItem("adminToken") },
        });
        if (active) setNotifications(res.data.data || []);
      } catch (err) {
        console.error("Failed to load notifications:", err);
        if (active) toast.error(err.response?.data?.message || "Unable to load notifications. Please try again.");
      } finally {
        if (active) setLoading(false);
      }
    };
    loadNotifications();
    return () => {
      active = false;
    };
  }, [API_URL]);
  return (
    <section className="min-h-screen md:ml-64 md:w-[calc(100%_-_16rem)] bg-linear-to-r from-indigo-900 via-purple-900 to-pink-900 text-white py-24 px-6 sm:px-10">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center gap-4 mb-10">
          <h2 className="text-4xl font-extrabold flex items-center gap-3">
            <Bell className="w-8 h-8 text-cyan-400" />
          Notifications
          </h2>

          {notifications.length > 0 && (
            <button
              onClick={clearAll}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg font-semibold"
            >
              Clear all
            </button>
          )}
        </div>
        {loading ? (
          <div className="text-center text-gray-300">Loading notifications...</div>
        ) : notifications.length === 0 ? (
          <div className="text-center text-gray-400">You're all caught up. No notifications yet.</div>
) : (
  <div className="space-y-4">
    {notifications.map((n) => (
      <div
        key={n._id}
        className={`p-5 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md flex justify-between items-center transition-all ${
          n.isRead ? "opacity-60" : "shadow-lg shadow-cyan-500/20"
        }`}
      >
        <div>
          <p className="text-lg font-semibold">{n.message}</p>
          <p className="text-sm text-gray-300">
            {new Date(n.createdAt).toLocaleString()}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {!n.isRead && (
            <button
              onClick={() => markAsRead(n._id)}
              aria-label="Mark notification as read"
              className="bg-cyan-600 hover:bg-cyan-700 p-2 rounded-full">
                <CheckCircle className="w-5 h-5"/>
              </button>
          )}
          <button onClick={()=>deleteNotification(n._id)} aria-label="Delete notification" className="bg-red-600 hover:bg-red-700 p-2 rounded-full">
            <Trash2 className="w-5 h-5"/>
          </button>
      </div>
      </div>
    ))}
    </div>
)}
      </div>
    </section>
  );
};

export default Notifications;
