import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../config/api";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);


  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (token) {
      navigate("/admin/list");
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const { data } = await axios.post(`${API_URL}/api/admin/login`, {
        email,
        password,
      });
      if (data.success) {
        localStorage.setItem("adminToken", data.token);
        navigate("/admin/list");
      } else {
        setError(data.message || "Unable to sign in. Please check your credentials.");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Could not connect to the server. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-r from-indigo-900 via-purple-900 to-pink-900 relative overflow-hidden">
        <div className="absolute w-72 h-24 bg-pink-500 rounded-full blur-3xl opacity-20 bottom-20 animate-pulse"></div>

        <div className="absolute w-72 h-24 bg-indigo-500 rounded-full blur-3xl opacity-20 bottom-20 animate-pulse"></div>

        <form
          onSubmit={handleSubmit}
          className="relative z-20 bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl p-8 rounded-2xl text-white w-96 flex flex-col items-center transition-all duration-300 hover:scale-[1.02]"
        >
          <h2 className="text-3xl font-bold mb-6 text-center text-white">
            Admin sign in
          </h2>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 mb-4 rounded-lg bg-white/20 border border-white/20 placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-400 text-white"
            required
          />
          
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 mb-4 rounded-lg bg-white/20 border border-white/20 placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-400 text-white"
            required
          />

          {error && (
            <p role="alert" className="mb-4 text-sm text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 p-3 rounded-lg font-semibold shadow-lg hover:shadow-pink-500/30 transition-all duration-300 hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
  );
};
export default AdminLogin;
