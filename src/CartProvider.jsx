import { useState, createContext } from "react";

export const CartContext = createContext();

export default function CartProvider(props) {
  // Calculate the total amount of all items in the cart
  function getTotalAmount() {
    // For each item, multiply its price by its quantity, then sum all
    return cart.reduce((total, item) => total + item.price * item.qty, 0);
  }
  // cart is now an array of product objects, each with id, title, price, description, category, image, and qty
  const [cart, setCart] = useState([]);

  function getProductQty(id) {
    const item = cart.find((p) => p.id === id);
    return item ? item.qty : 0;
  }

  function handleChange(id, value) {
    const newValue = parseInt(value, 10);
    setCart((prev) => {
      if (isNaN(newValue) || newValue <= 0) {
        return prev.filter((item) => item.id !== id);
      }
      return prev.map((item) =>
        item.id === id ? { ...item, qty: newValue } : item,
      );
    });
  }

  function addToCart(product, qty = 1) {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + qty } : item,
        );
      } else {
        return [...prev, { ...product, qty }];
      }
    });
  }

  function increaseQty(id) {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item,
      ),
    );
  }

  function reduceQty(id) {
    setCart((prev) => {
      return prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty - 1 } : item))
        .filter((item) => item.qty > 0);
    });
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }

  function getCartCount() {
    return cart.reduce((total, item) => total + item.qty, 0);
  }

  return (
    <div>
      <CartContext.Provider
        value={{
          cart,
          addToCart,
          removeFromCart,
          getCartCount,
          increaseQty,
          reduceQty,
          handleChange,
          getProductQty,
          getTotalAmount,
        }}
      >
        {props.children}
      </CartContext.Provider>
    </div>
  );
}
