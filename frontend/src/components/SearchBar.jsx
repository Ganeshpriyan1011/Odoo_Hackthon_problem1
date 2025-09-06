const SearchBar = ({ search, setSearch, onSearch }) => (
  <div className="flex gap-2 mb-4">
    <input
      type="text"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      placeholder="Search products..."
      className="border p-2 flex-1"
    />
    <button onClick={onSearch} className="bg-green-700 text-white px-4 py-2">Search</button>
  </div>
);

export default SearchBar;
