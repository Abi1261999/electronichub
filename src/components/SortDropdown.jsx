export default function SortDropdown({ sortOption, setSortOption }) {
  return (
    <div className="w-full sm:w-64">
      <select
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
        className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition
                   focus:ring-2 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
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