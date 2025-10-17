import React, { useContext, useEffect, useState } from "react";
import { CartContext } from "./CartProvider";

export default function Shop() {
  const { addToCart, increaseQty, reduceQty, handleChange, getProductQty } =
    useContext(CartContext);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2>Loading products...</h2>;
  }

  return (
    <div className="p-6 grid grid-cols-2 md:grid-cols-3 gap-6">
      {products.map((product) => (
        <div key={product.id} className="border p-4 rounded-lg shadow-md">
          <img
            src={product.image}
            alt={product.title}
            className="h-40 w-full object-contain mb-2"
          />
          <h2 className="font-semibold text-lg">{product.title}</h2>
          <p className="text-gray-700">${product.price}</p>

          <div className="flex items-center gap-2 mt-2">
            <button
              onClick={() => reduceQty(product.id)}
              className="px-2 py-1 bg-gray-200 rounded"
            >
              -
            </button>

            <input
              type="number"
              min="0"
              value={getProductQty(product.id) || 0}
              onChange={(e) => handleChange(product.id, e.target.value)}
              className="w-12 text-center border rounded"
            />

            <button
              onClick={() => increaseQty(product.id)}
              className="px-2 py-1 bg-gray-200 rounded"
            >
              +
            </button>
          </div>

          <button
            onClick={() => addToCart(product)}
            className="mt-3 w-full bg-blue-600 text-white py-1 rounded"
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}
