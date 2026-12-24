import { useContext } from "react";
import { Link as ScrollLink } from "react-scroll";
import {
  Home,
  FolderOpen,
  ShoppingBag,
  Mail,
  User,
  ListOrderedIcon,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { ShopContext } from "../context/ShopContext.js";

const menuItemsData = [
  { to: "home", label: "Home", Icon: Home },
  { to: "categories", label: "Categories", Icon: FolderOpen },
  { to: "shop", label: "Shop", Icon: ShoppingBag },
  { to: "contact", label: "Contact", Icon: Mail },
];

export const MenuItems = ({ setSidebarOpen, isMobile }) => {
  const navigate = useNavigate();
  const closeSidebar = () => {
    if (setSidebarOpen) setSidebarOpen(false);
  };

  const { cartItems, token, setToken, setCartItems } = useContext(ShopContext);

  const location = useLocation();
  const isHomePage = location.pathname === "/" || location.pathname === "/home";

  const totalItems = Object.values(cartItems).reduce((a, b) => a + b, 0);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken("");
    setCartItems({});
    navigate("/");
    closeSidebar();
  };

  return (
    <div
      className={`flex md:justify-center lg:justify-end ${isMobile ? "flex-col space-y-6 items-start px-4 gap-y-2" : "flex-row w-full items-center gap-4"}`}
    >
      {menuItemsData.map(({ to, label, Icon }) => {
        return isHomePage ? (
          <ScrollLink
            key={to}
            to={to}
            smooth={true}
            offset={-80}
            duration={500}
            spy={true}
            onClick={closeSidebar}
            className="flex items-center gap-3 px-4 py-3 rounded-lg             h-9 transition-all shrink-0 w-auto min-w-20 text-gray-200 hover:bg-white/10 hover:text-white hover:shadow-xl cursor-pointer"
            activeClass="bg-linear-to-r from-indigo-500 to-pink-500 text-white shadow-lg"
          >
            <Icon className="w-6 h-6" />
            <span className="font-semibold text-base">{label}</span>
          </ScrollLink>
        ) : (
          <button
            key={to}
            onClick={() => {
              navigate(`/home#${to}`);
              closeSidebar();
            }}
            className="flex items-center gap-3 px-4 py-3 rounded-lg h-9 transition-all shrink-0 w-auto min-w-20 text-gray-200 hover:bg-white/10 hover:shadow-md cursor-pointer"
          >
            <Icon className="w-6 h-6" />
            <span className="font-semibold text-base">{label}</span>
          </button>
        );
      })}

      <button className="flex items-center gap-3 px-4 py-3 font-bold rounded-lg h-9 transition-all shrink-0 w-auto min-w-20 text-gray-200 hover:bg-white/10 hover:shadow-md cursor-pointer" onClick={()=>{navigate("/orders")}}>
        <ListOrderedIcon/>
        <span>MY Orders</span>
      </button>

      <button
        type="button"
        aria-label={`Open cart${totalItems > 0 ? ` with ${totalItems} ${totalItems === 1 ? "item" : "items"}` : ""}`}
        onClick={() => {
          navigate("/cart");
          closeSidebar();
        }}
        className="relative flex items-center gap-3 px-4 py-3 rounded-lg h-9 transition-all shrink-0 w-auto min-w-20 text-gray-200 cursor-pointer"
      >
        <ShoppingBag className="w-6 h-6" />
        {totalItems > 0 && (
          <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 text-xs font-bold text-white bg-red-500 rounded-full flex items-center justify-center">
            {totalItems}
          </span>
        )}
      </button>

      {!token ? (
        <button
          onClick={() => {
            navigate("/login");
            closeSidebar();
          }}
          className="flex items-center gap-2 px-4 py-3 rounded-lg bg-cyan-400 text-white font-semibold hover:bg-cyan-500 transition-all"
        >
          Sign in
        </button>
      ) : (
        <div className="flex items-center gap-4">
          <div className="flex items-center cursor-pointer gap-2 px-4 py-3 rounded-lg h-9 bg-white/10 text-white font-semibold hover:bg-gray-600" onClick={()=>{navigate("/profile")}}>
            <User className="w-6 h-6 " />
            <span>Profile</span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-3 rounded-lg h-9 cursor-pointer bg-red-500 text-white font-semibold hover:bg-red-600 transition-all "
          >
            Sign out
          </button>
        </div>
      )}
    </div>
  );
};
