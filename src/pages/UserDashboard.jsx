import { useState } from "react";
import Products from "./Products";
import Cart from "./Cart";
import MyOrders from "./MyOrders";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function UserDashboard() {
  const [activePage, setActivePage] = useState("products");
  const navigate = useNavigate();

  const logout = async () => {
    await axios.post(
      "http://localhost:8080/api/auth/logout",
      {},
      { withCredentials: true }
    );
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside
        /* className="w-64 bg-black text-white p-6" */ className="
    w-64
    text-white
    p-6
    bg-gradient-to-b
    
    from-blue-950
    via-purple-950

    via-violet-950
    to-fuchsia-950
    shadow-xl
  "
      >
        <h2 className="text-2xl font-['Playfair_Display'] font-bold mb-8">
          User Dashboard
        </h2>

        <ul className="space-y-3">
          <li
            onClick={() => setActivePage("products")}
            className={navClass(activePage === "products")}
          >
            Products
          </li>

          <li
            onClick={() => setActivePage("cart")}
            className={navClass(activePage === "cart")}
          >
            Cart
          </li>

          <li
            onClick={() => setActivePage("orders")}
            className={navClass(activePage === "orders")}
          >
            My Orders
          </li>

          <li
            /* className="p-2 cursor-pointer rounded bg-red-600 text-center mt-6" */
            className="
    cursor-pointer
    p-2
    rounded
    text-center
    font-['Inter']
    mt-10
    bg-white/20
    hover:bg-white/30
    transition-all
    duration-200
  "
            onClick={logout}
          >
            Logout
          </li>
        </ul>
      </aside>

      {/* Content */}
      <main className="flex-1 p-10">
        {activePage === "products" && <Products />}
        {activePage === "cart" && <Cart />}
        {activePage === "orders" && <MyOrders />}
      </main>
    </div>
  );
}
const navClass = (active) =>
  `
  cursor-pointer
  p-2
  font-['Inter']
  rounded
  transition-all
  duration-200
  ${active ? "bg-white text-indigo-700 font-semibold" : "hover:bg-white/20"}
  `;
