import heroImage from "../assets/bg.png";
import { ShoppingCart } from "lucide-react";
export const Hero = () => {
  return (
    <section className="relative w-full min-h-screen pt-20 md:pt-24 bg-linear-to-r from-indigo-900 via-purple-900 to-pink-900 text-white flex items-center">
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 flex flex-col-reverse md:flex-row items-center gap-16">
        <div className="flex-1 space-y-8">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight tracking-tight">
            Discover your next favorite
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-200 max-w-xl">
            Explore the latest in fashion, electronics, and everyday essentials.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-6 mt-6">
            <button
              type="button"
              onClick={() => document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" })}
              className="flex items-center gap-3 bg-cyan-400 hover:bg-cyan-500 text-indigo-900 font-bold px-8 py-4 rounded-2xl text-lg shadow-2xl transition-transform transform hover:scale-105"
            >
              
              Browse categories
            </button>
            <button
              type="button"
              onClick={() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" })}
              className="flex items-center gap-3 bg-cyan-400 hover:bg-cyan-500 text-indigo-900 font-bold px-8 py-4 rounded-2xl text-lg shadow-2xl transition-transform transform hover:scale-105"
            >
              <ShoppingCart className="w-6 h-6" />
              Shop now
            </button>
          </div>
        </div>
        <div className="flex-1 relative w-full max-w-lg">
          <img
            src={heroImage}
            alt="Shopping woman"
            className="block w-full h-auto object-cover rounded-3xl shadow-2xl"
          />
          <div className="absolute top-6 left-6 bg-red-500 text-white px-5 py-3 rounded-full font-bold shadow-lg animate-pulse text-lg">
            Deals up to 50% off
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-32"
        >
          <path
            d="M0,96 C180,20 340,130 520,54 C700,-20 900,126 1200,42 L1200,120 L0,120 Z"
            className="fill-white"
          />
        </svg>
      </div>
    </section>
  );
};
