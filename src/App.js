import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Mens from "./pages/Mens.js";
import Womens from "./pages/Womens";
import Accessories from "./pages/Accessories";
import Cart from "./pages/Cart";

function App() {
  const [cart, setCart] = useState([]);

  return (
    <div className="appShell">
      <Navbar cartCount={cart.length} />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mens" element={<Mens cart={cart} setCart={setCart} />} />
          <Route path="/womens" element={<Womens cart={cart} setCart={setCart} />} />
          <Route path="/accessories" element={<Accessories cart={cart} setCart={setCart} />} />
          <Route path="/cart" element={<Cart cart={cart} />} />
        </Routes>
      </main>
      <footer className="footer">
        <span>SportWave Outfitters © {new Date().getFullYear()}</span>
      </footer>
    </div>
  );
}

export default App;
