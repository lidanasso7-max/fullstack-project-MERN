import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AlertCircle, Loader2, Mail, RefreshCw, ShieldCheck, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext.js";

const Profile = () => {
  const { url, token } = useContext(ShopContext);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return undefined;
    }

    let active = true;

    const fetchUserData = async () => {
      try {
        const res = await axios.get(`${url}/api/user/me`, {
          headers: { token },
        });
        if (!res.data.success || !res.data.data) {
          throw new Error(res.data.message || "Unable to load your profile.");
        }
        if (active) setUser(res.data.data);
      } catch (err) {
        console.error("Failed to load your profile:", err);
        if (active) {
          setError(err.response?.data?.message || err.message || "Unable to load your profile.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchUserData();
    return () => {
      active = false;
    };
  }, [retryCount, token, url]);

  const pageClassName = "min-h-screen bg-linear-to-r from-indigo-900 via-purple-900 to-pink-900 px-6 py-24 text-white";

  if (!token) {
    return (
      <section className={`${pageClassName} flex items-center justify-center text-center`}>
        <div>
          <UserRound className="mx-auto mb-4 h-12 w-12 text-cyan-300" />
          <h1 className="mb-3 text-3xl font-bold">Your profile</h1>
          <p className="mb-6 text-gray-300">Sign in to view your profile information.</p>
          <Link to="/login" className="inline-flex rounded-xl bg-cyan-500 px-6 py-3 font-semibold hover:bg-cyan-400">
            Sign in
          </Link>
        </div>
      </section>
    );
  }

  if (loading) {
    return (
      <section className={`${pageClassName} flex items-center justify-center`}>
        <div className="text-center">
          <Loader2 className="mx-auto mb-4 h-12 w-12 animate-spin text-cyan-300" />
          <p className="text-lg text-gray-200">Loading your profile...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className={`${pageClassName} flex items-center justify-center text-center`}>
        <div className="max-w-md rounded-3xl border border-white/20 bg-white/10 p-8 shadow-xl backdrop-blur-md">
          <AlertCircle className="mx-auto mb-4 h-12 w-12 text-red-300" />
          <h1 className="mb-3 text-2xl font-bold">Profile unavailable</h1>
          <p role="alert" className="mb-6 text-gray-200">{error}</p>
          <button
            type="button"
            onClick={() => {
              setLoading(true);
              setError("");
              setRetryCount((count) => count + 1);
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

  if (!user) return null;

  return (
    <section className={pageClassName}>
      <div className="mx-auto max-w-4xl">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold">My profile</h1>
          <p className="mt-3 text-gray-300">Your account information</p>
        </header>

        <div className="overflow-hidden rounded-3xl border border-white/20 bg-white/10 shadow-2xl backdrop-blur-md">
          <div className="flex flex-col items-center gap-5 bg-white/5 px-6 py-10 sm:flex-row sm:px-10">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-linear-to-r from-cyan-400 to-blue-500 text-4xl font-bold text-white shadow-lg">
              {user.name?.trim()?.charAt(0).toUpperCase() || "U"}
            </div>
            <div className="text-center sm:text-left">
              <h2 className="text-3xl font-bold">{user.name}</h2>
              <p className="mt-2 flex items-center justify-center gap-2 text-gray-300 sm:justify-start">
                <Mail className="h-4 w-4" />
                {user.email}
              </p>
            </div>
          </div>

          <div className="grid gap-4 p-6 sm:grid-cols-2 sm:p-10">
            <div className="rounded-2xl border border-white/10 bg-black/10 p-5">
              <p className="mb-2 text-sm text-gray-400">Full name</p>
              <p className="font-semibold">{user.name}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/10 p-5">
              <p className="mb-2 text-sm text-gray-400">Email address</p>
              <p className="break-all font-semibold">{user.email}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/10 p-5 sm:col-span-2">
              <p className="mb-2 text-sm text-gray-400">Account type</p>
              <p className="flex items-center gap-2 font-semibold">
                <ShieldCheck className="h-5 w-5 text-cyan-300" />
                {user.role === "admin" ? "Administrator" : "Customer"}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <Link to="/orders" className="rounded-xl border border-white/30 px-6 py-3 font-semibold transition hover:bg-white/10">
            View my orders
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Profile;
