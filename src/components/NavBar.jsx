import React from "react";
import { ShoppingCart } from "lucide-react";
import { NavLink } from "react-router-dom";

const NavBar = () => {
  return (
    <nav className="w-full bg-white shadow-md px-6 py-4 flex items-center justify-between">
      {/* Logo */}
      <div className="text-2xl font-bold tracking-wide cursor-pointer">
        ShopCart
      </div>

      {/* Menu */}
      <div className="flex items-center gap-8">
        <NavLink to="/" className="hover:text-blue-600 transition">
          Home
        </NavLink>

        <NavLink to="/categories" className="hover:text-blue-600 transition">
          Categories
        </NavLink>

        {/* Cart Icon */}
        <div className="relative cursor-pointer">
          <ShoppingCart size={24} />
          <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
            3
          </span>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
