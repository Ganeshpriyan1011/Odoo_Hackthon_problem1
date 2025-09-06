import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function ProductFeed() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const navigate = useNavigate();

  const categories = ["All", "Electronics", "Books", "Clothing", "Furniture"];

  // Fetch products from backend
  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/products");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error(err);
      alert("⚠️ Failed to load products");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Filtered & searched products
  const filteredProducts = products.filter((p) => {
    const matchCategory = categoryFilter === "All" || p.category === categoryFilter;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">EcoFinds</h1>
        <button
          onClick={() => navigate("/add")}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md font-bold"
        >
          + Add Product
        </button>
      </div>

      {/* Search & Category */}
      <div className="flex gap-4 mb-6 flex-wrap">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-2 rounded-md bg-gray-800 text-white flex-1"
        />
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="p-2 rounded-md bg-gray-800 text-white"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat} className="text-black">
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Product List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredProducts.length === 0 && (
          <p className="text-gray-400 col-span-full">No products found.</p>
        )}
        {filteredProducts.map((product) => (
          <div
            key={product._id}
            className="bg-gray-800 rounded-lg p-4 flex flex-col justify-between shadow-lg"
          >
            <div>
              <div className="h-40 w-full bg-gray-700 mb-4 rounded-md flex items-center justify-center">
                <span className="text-gray-400">Image Placeholder</span>
              </div>
              <h2 className="text-xl font-bold">{product.title}</h2>
              <p className="text-gray-300">${product.price}</p>
              <p className="text-gray-400 text-sm">{product.category}</p>
            </div>
            <button
              onClick={() => navigate(`/product/${product._id}`)}
              className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-bold"
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
