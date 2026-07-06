import { useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaHeart,
  FaShoppingCart,
  FaStar,
  FaMinus,
  FaPlus,
} from "react-icons/fa";
import { toast } from "react-toastify";

import products from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export default function ProductDetails() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const [quantity, setQuantity] = useState(1);

  const { addToCart } = useCart();

  const {
    toggleWishlist,
    isInWishlist,
  } = useWishlist();

  if (!product) {
    return (
      <div className="px-6 py-20 text-center text-3xl font-bold">
        Product Not Found
      </div>
    );
  }

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }

    toast.success(
      `${quantity} item(s) added to cart`
    );
  };

  const handleWishlist = () => {
    toggleWishlist(product);

    if (isInWishlist(product.id)) {
      toast.info("Removed from Wishlist");
    } else {
      toast.success("Added to Wishlist");
    }
  };

  return (
    <section className="overflow-hidden py-10 sm:py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{
              opacity: 0,
              x: -40,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-blue-100/70 blur-3xl dark:bg-blue-900/30" />

            <div className="overflow-hidden rounded-3xl bg-white p-3 shadow-2xl dark:bg-slate-800">
              <img
                src={product.image}
                alt={product.name}
                className="aspect-square w-full rounded-2xl object-cover transition duration-700 hover:scale-105 sm:aspect-[4/3] lg:aspect-square"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              x: 40,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{ duration: 0.6 }}
            className="lg:pt-4"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
              {product.category}
            </p>

            <h1 className="mt-3 text-4xl font-bold leading-tight text-slate-900 dark:text-white sm:text-5xl">
              {product.name}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <FaStar className="text-yellow-400" />

              <span className="font-semibold">
                {product.rating}
              </span>

              <span className="text-gray-500">
                (145 Reviews)
              </span>

            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-5">
              <span className="text-4xl font-bold text-slate-900 dark:text-white">
                ₹{product.price}
              </span>

              <span className="line-through text-xl text-gray-400">
                ₹{product.originalPrice}
              </span>

              <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm">
                {discount}% OFF
              </span>

            </div>

            <p className="mt-8 max-w-2xl text-gray-600 leading-8 dark:text-gray-300">
              {product.description}
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
              <h3 className="font-semibold text-slate-900 dark:text-white">
                Quantity
              </h3>

              <div className="flex w-fit items-center gap-3 rounded-2xl bg-gray-100 p-2 dark:bg-slate-800">
                <button
                  onClick={() =>
                    quantity > 1 &&
                    setQuantity(quantity - 1)
                  }
                  className="rounded-xl bg-white p-3 text-slate-700 shadow-sm transition hover:bg-blue-600 hover:text-white dark:bg-slate-700 dark:text-white"
                >
                  <FaMinus />
                </button>

                <span className="min-w-8 text-center text-xl font-bold dark:text-white">
                  {quantity}
                </span>

                <button
                  onClick={() =>
                    setQuantity(quantity + 1)
                  }
                  className="rounded-xl bg-white p-3 text-slate-700 shadow-sm transition hover:bg-blue-600 hover:text-white dark:bg-slate-700 dark:text-white"
                >
                  <FaPlus />
                </button>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <button
                onClick={handleAddToCart}
                className="flex flex-1 items-center justify-center gap-3 rounded-xl bg-blue-600 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700"
              >
                <FaShoppingCart />

                Add To Cart
              </button>

              <button
                onClick={handleWishlist}
                className={`flex items-center justify-center rounded-xl px-6 py-4 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 ${
                  isInWishlist(product.id)
                    ? "bg-red-500"
                    : "bg-gray-500"
                }`}
              >
                <FaHeart />
              </button>
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.55 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mt-14 sm:mt-16"
        >
          <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-white">
            Specifications
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Object.entries(product.specifications).map(([key, value]) => (
              <div
                key={key}
                className="rounded-2xl bg-gray-100 p-5 transition hover:-translate-y-1 hover:shadow-lg dark:bg-slate-800"
              >
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  {key}
                </h3>

                <p className="mt-1 text-gray-600 dark:text-gray-300">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.55, delay: 0.1 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 grid gap-4 md:grid-cols-3"
        >
          {[
            {
              title: "Free Delivery",
              text: "Delivery in 3-5 business days.",
              icon: "🚚",
              className: "bg-blue-50 dark:bg-blue-950/40",
            },
            {
              title: "1 Year Warranty",
              text: "Manufacturer warranty included.",
              icon: "🛡",
              className: "bg-green-50 dark:bg-green-950/40",
            },
            {
              title: "7-Day Replacement",
              text: "Hassle-free replacement policy.",
              icon: "↩",
              className: "bg-orange-50 dark:bg-orange-950/40",
            },
          ].map((item) => (
            <div
              key={item.title}
              className={`${item.className} rounded-2xl p-6 text-center transition hover:-translate-y-1 hover:shadow-lg`}
            >
              <div className="text-4xl">{item.icon}</div>

              <h3 className="mt-4 font-bold text-slate-900 dark:text-white">
                {item.title}
              </h3>

              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                {item.text}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}