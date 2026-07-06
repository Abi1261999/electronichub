import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ProductCard from "./ProductCard";
import products from "../data/products";
import { FaArrowRight } from "react-icons/fa";

export default function FeaturedProducts() {

  // Show one featured product from each category
  const featuredProducts = [
    products.find((p) => p.category === "Smartwatch"),
    products.find((p) => p.category === "Earbuds"),
    products.find((p) => p.category === "Speaker"),
    products.find((p) => p.category === "Headphones"),
  ];

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true }}
          className="mb-10 text-center sm:mb-12"
        >
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Featured Products
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-gray-500 dark:text-gray-300">
            Explore our best-selling gadgets across every category.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-12 flex justify-center"
        >
          <Link
            to="/products"
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition duration-300 hover:-translate-y-1 hover:bg-blue-700"
          >
            View All Products
            <FaArrowRight />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}