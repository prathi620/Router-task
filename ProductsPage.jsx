import React, { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const { cart, addToCart, removeFromCart } = useContext(CartContext);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then(setProducts)
      .catch((err) => console.error("Error fetching:", err));
  }, []);

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 w-full min-h-screen bg-neutral-100">
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search products..."
          className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:ring-2 focus:ring-amber-400 outline-none"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 justify-items-center">
        {filtered.map((item) => {
          const inCart = cart.some((c) => c.id === item.id);
          return (
            <ProductCard
              key={item.id}
              img={item.image}
              name={item.title}
              details={item.description}
              category={item.category}
              price={item.price}
              inCart={inCart}
              onAddToCart={() => addToCart(item)}
              onRemoveFromCart={() => removeFromCart(item.id)}
            />
          );
        })}
      </div>
    </div>
  );
}

export default ProductsPage;
