import React, { useState } from "react";

function ProductCard({ img, name, details, category, price, inCart, onAddToCart, onRemoveFromCart }) {
  const [openModal, setOpenModal] = useState(false);

  const handleCartToggle = (e) => {
    e.stopPropagation();
    if (inCart) onRemoveFromCart();
    else onAddToCart();
  };

  return (
    <>
      <div
        className="rounded-lg border border-gray-300 bg-white hover:shadow-lg cursor-pointer flex flex-col justify-between w-full h-[450px]"
        onClick={() => setOpenModal(true)}
      >
        <div className="h-52 flex justify-center items-center bg-gray-100">
          <img src={img} alt={name} className="object-contain w-full h-full p-3" />
        </div>

        <div className="p-4 flex flex-col flex-grow justify-between">
          <div className="flex flex-col flex-grow">
            <h1 className="font-semibold text-base text-black mb-1 text-center line-clamp-2">
              {name}
            </h1>
            <p className="text-gray-600 text-sm mb-1 text-center line-clamp-2">{details}</p>
            <p className="text-xs text-gray-500 capitalize text-center">{category}</p>
          </div>

          <div className="mt-auto text-center">
            <p className="text-lg font-semibold text-amber-700 mt-2">
              ₹{price.toFixed(2)}
            </p>

            <button
              onClick={handleCartToggle}
              className={`mt-3 ${
                inCart ? "bg-red-500 hover:bg-red-600" : "bg-amber-500 hover:bg-amber-600"
              } text-white py-2 px-4 rounded-md text-sm font-semibold w-full`}
            >
              {inCart ? "Remove from Cart" : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>
      {openModal && (
        <div
          className="fixed inset-0 bg-black/70 flex justify-center items-center z-50"
          onClick={() => setOpenModal(false)}
        >
          <div
            className="bg-white rounded-xl shadow-lg w-[400px] max-h-[90vh] overflow-y-auto p-6 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={img} alt={name} className="w-full h-60 object-contain mb-4" />
            <h2 className="text-xl font-bold text-gray-800 mb-2">{name}</h2>
            <p className="text-gray-600 text-sm mb-3">{details}</p>
            <p className="text-gray-500 text-sm capitalize mb-3">{category}</p>
            <p className="text-lg font-semibold text-amber-700 mb-4">
              ₹{price.toFixed(2)}
            </p>

            <button
              onClick={handleCartToggle}
              className={`${
                inCart ? "bg-red-500 hover:bg-red-600" : "bg-amber-500 hover:bg-amber-600"
              } text-white px-4 py-2 rounded-lg font-semibold w-full`}
            >
              {inCart ? "Remove from Cart" : "Add to Cart"}
            </button>

            <button
              onClick={() => setOpenModal(false)}
              className="block mt-4 text-red-500 font-semibold hover:underline mx-auto"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default ProductCard;
