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
    <div className="bg-white shadow-lg rounded-2xl p-6 space-y-8">

      {/* Categories */}
      <div>
        <h2 className="text-xl font-bold mb-4">
          Categories
        </h2>

        <div className="space-y-3">
          {categories.map((category) => (
            <label
              key={category}
              className="flex items-center gap-3 cursor-pointer"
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

      {/* Price */}
      <div>
        <h2 className="text-xl font-bold mb-4">
          Price
        </h2>

        <div className="space-y-3">
          {prices.map((price) => (
            <label
              key={price}
              className="flex items-center gap-3 cursor-pointer"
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

    </div>
  );
}