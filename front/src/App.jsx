import { Route, Routes } from "react-router-dom";
import { Cart } from "./Pages/Cart.jsx";
import { Home } from "./Pages/Home.jsx";
import { MyOrders } from "./Pages/MyOrders.jsx";
import Profile from "./Pages/Profile.jsx";
import { Product } from "./Pages/Product.jsx";
import { Verify } from "./Pages/Verify.jsx";
import { Header } from "./components/Header.jsx";
import { LogIn } from "./components/LogIn.jsx";
import { SignUp } from "./components/SignUp.jsx";
import { Order } from "./Pages/Order.jsx";
import ShopContextProvider from "./context/ShopContext.jsx";

function App() {
  return (
    <ShopContextProvider>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/product/:productId" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/order" element={<Order />} />
        <Route path="/orders" element={<MyOrders />} />
        <Route path="/verify" element={<Verify />} />
        <Route path="/login" element={<LogIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/profile" element={<Profile/>} />
      </Routes>
    </ShopContextProvider>
  );
}

export default App;
