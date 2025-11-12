import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

function CartPage() {
  const { cart, removeFromCart, increaseQuantity, decreaseQuantity, totalPrice } =
    useContext(CartContext);

  const discount = totalPrice * 0.1;
  const finalPrice = totalPrice - discount;

  return (
    <div className="bg-neutral-900 text-white px-6 py-10 w-full min-h-screen">
      <h1 className="text-4xl font-bold mb-8 flex items-center gap-3">Your Cart</h1>

      {cart.length === 0 ? (
        <p className="text-gray-400 italic text-lg">Your cart is empty.</p>
      ) : (
        <>
          <div className="space-y-6">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap justify-between items-center border-b border-gray-700 pb-5"
              >
                <div className="flex items-center space-x-6 w-full sm:w-1/2">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-20 object-contain rounded-lg bg-neutral-800 p-2"
                  />
                  <div>
                    <p className="font-semibold text-lg">{item.title}</p>
                    <p className="text-sm text-gray-400">
                      ₹{item.price.toFixed(2)} × {item.quantity} ={" "}
                      <span className="text-amber-400 font-semibold">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 mt-4 sm:mt-0">
                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    className="px-3 py-1 bg-gray-700 rounded hover:bg-gray-600"
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => increaseQuantity(item.id)}
                    className="px-3 py-1 bg-gray-700 rounded hover:bg-gray-600"
                  >
                    +
                  </button>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="ml-4 text-red-500 text-sm hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-right mt-10 font-semibold text-lg">
            <p className="text-amber-400">Total: ₹{totalPrice.toFixed(2)}</p>
            <p className="text-amber-400">Discount (10%): -₹{discount.toFixed(2)}</p>
            <p className="text-2xl text-green-400 mt-3">
              Final Price: ₹{finalPrice.toFixed(2)}
            </p>
          </div>
        </>
      )}
    </div>
  );
}

export default CartPage;
