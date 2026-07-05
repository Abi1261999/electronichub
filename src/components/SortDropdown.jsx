export default function SortDropdown({ sortOption, setSortOption }) {
  return (
    <div className="w-full md:w-64">
      <select
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
        className="w-full border border-gray-300 rounded-xl px-4 py-3
                   focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Sort By</option>
        <option value="priceLow">Price: Low to High</option>
        <option value="priceHigh">Price: High to Low</option>
        <option value="name">Name (A-Z)</option>
        <option value="rating">Rating</option>
      </select>
    </div>
  );
}