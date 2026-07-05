import { Link } from "react-router-dom";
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
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">
            Featured Products
          </h2>

          <p className="text-gray-500 mt-3">
            Explore our best-selling gadgets across every category.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

        {/* Show More Button */}
        <div className="flex justify-center mt-12">

         <Link
            to="/products"
            className="bg-blue-600 hover:bg-blue-700
             text-white px-8 py-4 rounded-xl
             font-semibold transition duration-300
             flex items-center gap-2"
>
  View All Products
  <FaArrowRight />
</Link>

        </div>

      </div>
    </section>
  );
}