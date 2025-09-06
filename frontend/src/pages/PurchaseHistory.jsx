const PurchaseHistory = () => {
  const purchases = [
    { id: 1, title: "Used Phone", price: 800, date: "2025-08-01" },
    { id: 2, title: "Desk", price: 250, date: "2025-08-20" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">Previous Purchases</h1>
      {purchases.map((item) => (
        <div key={item.id} className="border p-4 mb-2">
          {item.title} - ${item.price} <br />
          <span className="text-gray-500 text-sm">Purchased on {item.date}</span>
        </div>
      ))}
    </div>
  );
};

export default PurchaseHistory;
