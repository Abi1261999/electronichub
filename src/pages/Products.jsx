import { useMemo, useState, useEffect } from "react";
import { motion } from "framer-motion";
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
    <section className="py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="text-center lg:text-left">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
              Our Products
            </h1>

            <p className="mt-2 text-gray-500 dark:text-gray-300">
              Browse our premium electronics collection.
            </p>
          </div>

          <div className="flex w-full flex-col gap-4 sm:flex-row lg:w-auto">
            <SearchBar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />

            <SortDropdown
              sortOption={sortOption}
              setSortOption={setSortOption}
            />
          </div>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-4 lg:gap-10">
          <FilterSidebar
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedPrice={selectedPrice}
            setSelectedPrice={setSelectedPrice}
          />

          <div className="lg:col-span-3">
            {loading ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 xl:gap-8">
                {[...Array(6)].map((_, index) => (
                  <ProductSkeleton key={index} />
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="rounded-3xl bg-gray-50 py-20 text-center dark:bg-slate-800">
                <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
                  No products found.
                </h2>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 xl:gap-8">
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
