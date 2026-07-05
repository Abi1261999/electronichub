import { FaSearch } from "react-icons/fa";

export default function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="relative w-full md:w-96">
      <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full border border-gray-300 rounded-xl py-3 pl-12 pr-4
                   focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}