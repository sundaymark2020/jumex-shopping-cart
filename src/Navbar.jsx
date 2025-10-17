import { Link } from "react-router-dom";
import { CartContext } from "./CartProvider";
import { useContext } from "react";

export default function Navbar() {
  const count = useContext(CartContext).getCartCount();
  return (
    <nav className="flex gap-4  justify-end p-4 w-full items-center">
      <h1 className="bg-white  p-2 font-sans text-6xl flex-1">Jumex</h1>
      <Link to="/">Home</Link>
      <Link to="/shop">Shop</Link>
      <Link to="/cart">Cart {count} </Link>
    </nav>
  );
}
