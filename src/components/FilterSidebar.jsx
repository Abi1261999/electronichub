const categories = [
  "All",
  "Smartwatch",
  "Earbuds",
  "Speaker",
  "Headphones",
];

const prices = [
  "All",
  "Under ₹2000",
  "₹2000-₹4000",
  "Above ₹4000",
];

export default function FilterSidebar({
  selectedCategory,
  setSelectedCategory,
  selectedPrice,
  setSelectedPrice,
}) {
  return (
    <aside className="h-fit rounded-2xl bg-white p-6 shadow-lg dark:bg-slate-800">
      <div>
        <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">
          Categories
        </h2>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-1">
          {categories.map((category) => (
            <label
              key={category}
              className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2 transition hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-slate-700"
            >
              <input
                type="radio"
                name="category"
                checked={selectedCategory === category}
                onChange={() => setSelectedCategory(category)}
                className="accent-blue-600"
              />

              {category}
            </label>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">
          Price
        </h2>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {prices.map((price) => (
            <label
              key={price}
              className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2 transition hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-slate-700"
            >
              <input
                type="radio"
                name="price"
                checked={selectedPrice === price}
                onChange={() => setSelectedPrice(price)}
                className="accent-blue-600"
              />

              {price}
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}