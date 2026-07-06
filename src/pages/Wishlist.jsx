import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaHeart, FaShoppingCart, FaTrash } from "react-icons/fa";
import { toast } from "react-toastify";

import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

export default function Wishlist() {
  const {
    wishlist,
    toggleWishlist,
  } = useWishlist();

  const { addToCart } = useCart();

  if (wishlist.length === 0) {
    return (
      <section className="px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-4xl text-center"
        >

          <FaHeart className="mx-auto text-6xl text-red-500 mb-6" />

          <h1 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Your Wishlist is Empty
          </h1>

          <p className="mt-4 text-gray-500 dark:text-gray-300">
            Save your favourite products here.
          </p>

          <Link
            to="/products"
            className="mt-8 inline-block rounded-xl bg-blue-600 px-8 py-3 text-white transition hover:-translate-y-1 hover:bg-blue-700"
          >
            Browse Products
          </Link>
        </motion.div>
      </section>
    );
  }

  return (
    <section className="py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-6">
        <h1 className="mb-8 text-center text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl lg:mb-10 lg:text-left">
          My Wishlist
        </h1>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {wishlist.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              whileHover={{ y: -8 }}
              className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-lg transition hover:shadow-2xl dark:bg-slate-800"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-56 w-full object-cover transition duration-700 group-hover:scale-105 sm:h-60"
              />

              <div className="flex flex-1 flex-col p-5">
                <p className="text-blue-600">
                  {item.category}
                </p>

                <h2 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
                  {item.name}
                </h2>

                <div className="flex items-center justify-between mt-4">

                  <span className="text-2xl font-bold text-slate-900 dark:text-white">
                    ₹{item.price}
                  </span>

                  <span className="line-through text-gray-500">
                    ₹{item.originalPrice}
                  </span>

                </div>

                <div className="mt-auto flex gap-3 pt-6">
                  <button
                    onClick={() => {
                      addToCart(item);
                      toast.success("Added to Cart");
                    }}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-white transition hover:-translate-y-1 hover:bg-blue-700"
                  >
                    <FaShoppingCart />

                    Add to Cart
                  </button>

                  <button
                    onClick={() => {
                      toggleWishlist(item);
                      toast.info("Removed from Wishlist");
                    }}
                    className="rounded-xl bg-red-500 px-5 text-white transition hover:-translate-y-1 hover:bg-red-600"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}