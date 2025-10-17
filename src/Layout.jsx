import CartProvider from "./CartProvider";
import Navbar from "./Navbar";

function Layout({ children }) {
  return (
    <CartProvider>
      <Navbar />
      {children}
    </CartProvider>
  );
}

export default Layout;
