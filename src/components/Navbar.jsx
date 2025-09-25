// src/components/Navbar.jsx

import { Link } from "react-router-dom";
import { useCart } from "../utils/CartContext";

export default function Navbar() {
  const { totalQty } = useCart();
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
      {/* Logo */}
      <Link to="/" className="font-bold text-xl">
        NaaShop
      </Link>
      {/* Menu Navigasi */}
      <div className="flex gap-6">
        {/* Dashboard Links (DIUBAH) */}
        <Link to="/" className="hover:text-gray-200">
          Dashboard
        </Link>
        <Link to="/cart" className="hover:text-gray-200 relative">
          Keranjang
          {/* Menampilkan totalQty jika ada item di keranjang */}
          {totalQty > 0 && (
            <span className="bg-red-500 text-xs px-2 rounded-full absolute -top-2 -right-4">
              {totalQty}
            </span>
          )}
        </Link>
        <Link to="/checkout" className="hover:text-gray-200">
          Checkout
        </Link>
      </div>
    </nav>
  );
}