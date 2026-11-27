import React from "react";
import { useState, useContext } from "react";
import { Link as ScrollLink } from "react-scroll";
import { Home, FolderOpen, ShoppingBag, Mail, User } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

export const menuItemsData = [
  { to: "home", label: "Home", Icon: Home },
  { to: "catigories", label: "catigories", Icon: FolderOpen },
  { to: "shop", label: "shop", Icon: ShoppingBag },
  { to: "contact", label: "contact", Icon: Mail },
];

export const MenuItems = ({ setSidebarOpen, isMobile }) => {
  const navigate = useNavigate();

  const { cartItems, token, setToken } = useContext(ShopContext);

  const location = useLocation();

  const totalItems = Object.values(cartItems).reduce((a, b) => a + b, 0);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(false);
    navigate("/");
    setSidebarOpen(false);
  };

  return (
    <div
      className={`flex md:justify-center lg:justify-end ${isMobile ? "flex-col space-y-6 items-start px-4 gap-y-2" : "flex-row w-full items-center gap-4"}`}
    >
      {menuItemsData.map(({ to, label, Icon }) => {
        return location.pathname === "/" ? (
          <ScrollLink
            key={to}
            to={to}
            smooth={true}
            offset={-80}
            duration={500}
            spy={true}
            onClick={() => setSidebarOpen((prev) => !prev)}
            className="flex items-center gap-3 px-4 py-3 rounded-lg h-[35px] transition-all shrink-0 w-auto min-w-[80px] text-gray-200 hover:bg-white/10 hover:text-white hover:shadow-xl cursor-pointer"
            activeClass="bg-gradient-to-r from-indigo-500 to-pink-500 text-white shadow-lg"
          >
            <Icon className="w-6 h-6" />
            <span className="font-semibold text-base">{label}</span>
          </ScrollLink>
        ) : (
          <button
            key={to}
            onClick={() => {
              navigate("/");
              setSidebarOpen((prev) => !prev);
            }}
            className="flex items-center gap-3 px-4 py-4 rounded-lg h-[35px] transition-all shrink-0 w-auto min-w-[80px] text-gray-200 hover:bg-white/10 hover:shadow-md cursor-pointer"
          >
            <Icon className="w-6 h-6" />
            <span className="font-semibold text-base">{label}</span>
          </button>
        );
      })}

      <button
        onClick={() => {
          navigate("/cart");
          setSidebarOpen((prev) => !prev);
        }}
        className="relative flex items-center gap-3 px-4 py-3 rounded-lg h-[35px] transition-all shrink-0 w-auto min-w-[80px] text-gray-200 cursor-pointer"
      >
        <ShoppingBag className="w-6 h-6" />
        {totalItems > 0 && (
          <span className="absolute -top-1  w-4 h-3 text-xs font-bold text-white bg-red-500 rounded-full flex items-center justify-center">
            {totalItems}
          </span>
        )}
      </button>

      {!token ? (
        <button
          onClick={() => {
            navigate("/login");
            setSidebarOpen((prev) => !prev);
          }}
          className="flex items-center gap-2 px-4 py-3 rounded-lg bg-cyan-400 text-white font-semibold hover:bg-cyan-500 transition-all"
        >
          Login
        </button>
      ) : (
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-3 rounded-lg h-[35px] cursor-pointer bg-white/10 text-white font-semibold hover:bg-white/20 transition-all">
            <User className="w-6 h-6 " />
            <span>profile</span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-3 rounded-lg h-[35px] cursor-pointer bg-red-500 text-white font-semibold hover:bg-red-600 transition-all "
          >
            Log Out
          </button>
        </div>
      )}
    </div>
  );
};
