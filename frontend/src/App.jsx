import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProductFeed from "./pages/ProductFeed";
import AddProduct from "./pages/AddProduct";
import MyListings from "./pages/MyListings";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Dashboard from "./pages/Dashboard";
import PreviousPurchase from "./pages/PreviousPurchase";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsAuthenticated(!!token);
  }, []);

  const PrivateRoute = ({ children }) => {
    if (isAuthenticated === null) return <div className="text-center mt-20">Loading...</div>;
    return isAuthenticated ? children : <Navigate to="/login" />;
  };

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login setAuth={setIsAuthenticated} />} />
        <Route path="/signup" element={<Signup setAuth={setIsAuthenticated} />} />

        {/* Default route */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Protected Routes */}
        <Route path="/feed" element={<PrivateRoute><ProductFeed /></PrivateRoute>} />
        <Route path="/add" element={<PrivateRoute><AddProduct /></PrivateRoute>} />
        <Route path="/mylistings" element={<PrivateRoute><MyListings /></PrivateRoute>} />
        <Route path="/product/:id" element={<PrivateRoute><ProductDetail /></PrivateRoute>} />
        <Route path="/cart" element={<PrivateRoute><Cart /></PrivateRoute>} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/purchases" element={<PrivateRoute><PreviousPurchase /></PrivateRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
