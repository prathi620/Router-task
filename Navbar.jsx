import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <nav className="bg-neutral-900 text-white flex justify-between items-center px-8 py-4">
      <Link to="/" className="text-2xl font-bold text-amber-400">
        🛒 MyShop
      </Link>

      <div className="flex items-center gap-6">
        <Link to="/" className="hover:text-amber-400">
          Home
        </Link>
        <Link to="/cart" className="hover:text-amber-400 flex items-center">
          Cart
          {cart.length > 0 && (
            <span className="ml-2 bg-amber-500 text-black font-bold rounded-full px-2 text-sm">
              {cart.length}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
