import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaHeart, FaShoppingCart, FaStar } from "react-icons/fa";
import { toast } from "react-toastify";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const {
    toggleWishlist,
    isInWishlist,
  } = useWishlist();

  const wishlistAdded = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.name} added to cart`);
  };

  const handleWishlist = () => {
    toggleWishlist(product);

    if (wishlistAdded) {
      toast.info(`${product.name} removed from wishlist`);
    } else {
      toast.success(`${product.name} added to wishlist`);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      transition={{ duration: 0.3 }}
      className="
        group
        flex
        h-full
        flex-col
        overflow-hidden
        rounded-2xl
        border
        border-gray-100
        bg-white
        shadow-lg
        transition-all
        duration-300
        hover:shadow-2xl
        dark:border-slate-700
        dark:bg-slate-800
      "
    >
      <div className="relative overflow-hidden">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="
              h-56
              w-full
              object-cover
              transition-transform
              duration-700
              group-hover:scale-110
              sm:h-60
              lg:h-64
            "
          />
        </Link>

        <span
          className="
            absolute
            left-4
            top-4
            rounded-full
            bg-red-500
            px-3
            py-1
            text-xs
            font-semibold
            text-white
            shadow-md
          "
        >
          SALE
        </span>

        <button
          onClick={handleWishlist}
          className="
            absolute
            right-4
            top-4
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-full
            bg-white/90
            shadow-md
            backdrop-blur
            transition
            hover:scale-110
            dark:bg-slate-900/90
          "
        >
          <FaHeart
            className={`
              text-lg
              transition-all
              duration-300
              ${
                wishlistAdded
                  ? "text-red-500 scale-110"
                  : "text-gray-500"
              }
            `}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm text-blue-600">
          {product.category}
        </p>

        <Link to={`/product/${product.id}`}>
          <h3 className="mt-2 line-clamp-2 text-xl font-semibold text-slate-900 transition hover:text-blue-600 dark:text-white">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-2 mt-3">
          <FaStar className="text-yellow-400" />

          <span className="font-medium">
            {product.rating}
          </span>

          <span className="text-sm text-gray-400">
            (145)
          </span>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <span className="text-3xl font-bold text-slate-900 dark:text-white">
            ₹{product.price}
          </span>

          <span className="line-through text-gray-400">
            ₹{product.originalPrice}
          </span>
        </div>

        <button
          onClick={handleAddToCart}
          className="
            mt-auto
            flex
            w-full
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-blue-600
            py-3
            font-semibold
            text-white
            transition-all
            duration-300
            hover:scale-[1.02]
            hover:bg-blue-700
          "
        >
          <FaShoppingCart />

          Add To Cart
        </button>
      </div>
    </motion.div>
  );
}