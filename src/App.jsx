import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Landing from "./pages/Landing";
import Home from "./pages/Home";
import AdminLogin from "./pages/AdminLogin";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import TopBar from "./components/TopBar";
import "./App.css";

const App = () => {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [redirect, setRedirect] = useState(false);

  const addToCart = (item) => setCart([...cart, item]);
  const logout = () => {
    setUser(null);
    setCart([]);
    setRedirect(true);   // trigger redirect
  };

  return (
    <BrowserRouter>
      {user && <TopBar cartCount={cart.length} logout={logout} />}
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/home" element={<Home setUser={setUser} />} />
        <Route path="/admin" element={<AdminLogin setUser={setUser} />} />
        <Route path="/products" element={user ? <Products addToCart={addToCart} /> : <Navigate to="/" />} />
        <Route path="/cart" element={user ? <Cart cart={cart} /> : <Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
