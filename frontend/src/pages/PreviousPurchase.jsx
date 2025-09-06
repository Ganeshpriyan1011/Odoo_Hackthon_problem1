import { useState, useEffect } from "react";
const token = localStorage.getItem("token");

export default function PreviousPurchase() {
  const [purchases, setPurchases] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products/purchases", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(setPurchases)
      .catch(() => alert("❌ Failed to load purchases"));
  }, []);

  return (
    <div className="min-h-screen bg-black p-6 text-white">
      <h1 className="text-3xl font-bold mb-6">Previous Purchases</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {purchases.map(p => (
          <div key={p._id} className="bg-gray-900 p-4 rounded-lg shadow-lg">
            <div className="h-40 w-full bg-gray-800 mb-4 flex items-center justify-center">Image</div>
            <h2 className="text-xl font-bold">{p.title}</h2>
            <p className="text-gray-300">${p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
