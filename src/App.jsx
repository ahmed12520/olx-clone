import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import CartDrawer from "./components/CartDrawer";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Signup from "./pages/Signup";
import Login from "./pages/Login";

import products from "./data/products";

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart") || "[]")
  );
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("currentUser") || "null")
  );

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // ✅ Cart Functions
  function handleAdd(p) {
    setCart((prev) => [...prev, p]);
    setCartOpen(true);
  }

  function handleRemove(id) {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }

  function handleOpenCart() {
    setCartOpen(true);
  }

  function handleCloseCart() {
    setCartOpen(false);
  }

  // ✅ Auth Functions
  function handleLogin(userObj) {
    setUser(userObj);
    localStorage.setItem("currentUser", JSON.stringify(userObj));
  }

  function handleLogout() {
    localStorage.removeItem("currentUser");
    setUser(null);
  }

  return (
    <>
      <Navbar
        cartCount={cart.length}
        onOpenCart={handleOpenCart}
        user={user}
        onLogout={handleLogout}
      />

      <Routes>
        <Route
          path="/"
          element={<Home onAdd={handleAdd} products={products} />}
        />
       
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
      </Routes>

      {/* ✅ Footer */}
      <footer className="footer">
        <div className="container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>&copy; {new Date().getFullYear()} OLX-clone</div>
            <div style={{ display: "flex", gap: 12 }}>
              <a className="link" href="#">
                Privacy
              </a>
              <a className="link" href="#">
                Terms
              </a>
              <a className="link" href="#">
                Help
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* ✅ Cart Drawer */}
      {cartOpen && (
        <CartDrawer
          items={cart}
          onRemove={handleRemove}
          onClose={handleCloseCart}
        />
      )}
    </>
  );
}
