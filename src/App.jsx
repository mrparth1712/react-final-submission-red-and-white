import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Login from "./pages/Login";
import Shop from "./pages/Shop";
import SingleProduct from "./pages/SingleProduct";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/login"
          element={<Login setIsLoggedIn={setIsLoggedIn} />}
        />
        <Route
          path="/shop"
          element={isLoggedIn ? <Shop /> : <Navigate to="/" />}
        />
        <Route
          path="/product/:id"
          element={isLoggedIn ? <SingleProduct /> : <Navigate to="/" />}
        />
      </Routes>
    </Router>
  );
}
