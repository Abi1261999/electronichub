import { useMemo, useState, useEffect } from "react";
import ProductSkeleton from "../components/ProductSkeleton";

import SearchBar from "../components/SearchBar";
import FilterSidebar from "../components/FilterSidebar";
import SortDropdown from "../components/SortDropdown";
import ProductCard from "../components/ProductCard";

import products from "../data/products";

export default function Products() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPrice, setSelectedPrice] = useState("All");
  const [sortOption, setSortOption] = useState("");

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    filtered = filtered.filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (selectedCategory !== "All") {
      filtered = filtered.filter(
        (product) => product.category === selectedCategory
      );
    }

    if (selectedPrice === "Under ₹2000") {
      filtered = filtered.filter((product) => product.price < 2000);
    }

    if (selectedPrice === "₹2000-₹4000") {
      filtered = filtered.filter(
        (product) => product.price >= 2000 && product.price <= 4000
      );
    }

    if (selectedPrice === "Above ₹4000") {
      filtered = filtered.filter((product) => product.price > 4000);
    }

    switch (sortOption) {
      case "priceLow":
        filtered.sort((a, b) => a.price - b.price);
        break;

      case "priceHigh":
        filtered.sort((a, b) => b.price - a.price);
        break;

      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;

      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;

      default:
        break;
    }

    return filtered;
  }, [
    searchTerm,
    selectedCategory,
    selectedPrice,
    sortOption,
  ]);

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex flex-col lg:flex-row justify-between items-center gap-5 mb-10">
          <div>
            <h1 className="text-4xl font-bold">
              Our Products
            </h1>

            <p className="text-gray-500 mt-2">
              Browse our premium electronics collection.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <SearchBar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />

            <SortDropdown
              sortOption={sortOption}
              setSortOption={setSortOption}
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-10">

          <FilterSidebar
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedPrice={selectedPrice}
            setSelectedPrice={setSelectedPrice}
          />

          <div className="lg:col-span-3">

            {loading ? (

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {[...Array(6)].map((_, index) => (
                  <ProductSkeleton key={index} />
                ))}
              </div>

            ) : filteredProducts.length === 0 ? (

              <div className="text-center py-20">
                <h2 className="text-2xl font-semibold">
                  No products found.
                </h2>
              </div>

            ) : (

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                  />
                ))}

              </div>

            )}

          </div>

        </div>

      </div>
    </section>
  );
}
