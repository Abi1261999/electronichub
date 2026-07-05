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
  whileHover={{
    y: -8,
    scale: 1.02,
  }}
  transition={{ duration: 0.3 }}
  className="
    group
    bg-white
    dark:bg-slate-800
    rounded-2xl
    overflow-hidden
    shadow-lg
    hover:shadow-2xl
    border
    border-gray-100
    dark:border-slate-700
    transition-all
    duration-300
  "
>
      {/* Product Image */}

      <div className="relative">

        <Link to={`/product/${product.id}`}>
          <img
  src={product.image}
  alt={product.name}
  className="
      w-full
      h-64
      object-cover
      transition-transform
      duration-500
      group-hover:scale-110
  "
/>
        </Link>

        <span
  className="
    absolute
    top-4
    left-4
    bg-red-500
    text-white
    text-xs
    font-semibold
    px-3
    py-1
    rounded-full
    shadow-md
  "
>
  SALE
</span>

        <button
          onClick={handleWishlist}
         className="
absolute
top-4
right-4
w-11
h-11
bg-white/90
backdrop-blur
rounded-full
shadow-md
flex
items-center
justify-center
hover:scale-110
transition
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

      {/* Details */}

      <div className="p-5">

        <p className="text-sm text-blue-600">
          {product.category}
        </p>

        <Link to={`/product/${product.id}`}>
          <h3 className="text-xl font-semibold mt-2 hover:text-blue-600 transition">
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

        <div className="flex items-center gap-3 mt-5">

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
mt-6
w-full
bg-blue-600
hover:bg-blue-700
text-white
py-3
rounded-xl
font-semibold
flex
justify-center
items-center
gap-2
transition-all
duration-300
hover:scale-[1.02]
"
        >
          <FaShoppingCart />

          Add To Cart
        </button>

      </div>

    </motion.div>
  );
}