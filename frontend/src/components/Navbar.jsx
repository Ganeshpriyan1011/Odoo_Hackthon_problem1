// src/components/Navbar.jsx
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar flex justify-between items-center text-white">
      <Link to="/" className="text-2xl font-bold text-blue-400">
        EcoFinds
      </Link>
      <div className="space-x-4">
        <Link to="/products" className="btn">Products</Link>
        <Link to="/mylistings" className="btn-outline">My Listings</Link>
        <Link to="/cart" className="btn">Cart</Link>
        <Link to="/login" className="btn-outline">Login</Link>
      </div>
    </nav>
  );
};

export default Navbar;
