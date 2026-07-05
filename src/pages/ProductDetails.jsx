import { useMemo, useState } from "react";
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
      <div className="text-center py-20 text-3xl font-bold">
        Product Not Found
      </div>
    );
  }

  const discount = useMemo(() => {
    return Math.round(
      ((product.originalPrice - product.price) /
        product.originalPrice) *
        100
    );
  }, [product]);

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
    <section className="py-16">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Product Image */}

          <motion.div
            initial={{
              opacity: 0,
              x: -60,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              className="rounded-3xl shadow-2xl w-full hover:scale-105 transition duration-500"
            />
          </motion.div>

          {/* Product Details */}

          <motion.div
            initial={{
              opacity: 0,
              x: 60,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
          >
            <p className="text-blue-600 font-semibold uppercase">
              {product.category}
            </p>

            <h1 className="text-5xl font-bold mt-3">
              {product.name}
            </h1>

            {/* Rating */}

            <div className="flex items-center gap-2 mt-5">

              <FaStar className="text-yellow-400" />

              <span className="font-semibold">
                {product.rating}
              </span>

              <span className="text-gray-500">
                (145 Reviews)
              </span>

            </div>

            {/* Price */}

            <div className="flex items-center gap-5 mt-8">

              <span className="text-4xl font-bold">
                ₹{product.price}
              </span>

              <span className="line-through text-xl text-gray-400">
                ₹{product.originalPrice}
              </span>

              <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm">
                {discount}% OFF
              </span>

            </div>

            {/* Description */}

            <p className="mt-8 text-gray-600 leading-8">
              {product.description}
            </p>

            {/* Quantity */}

            <div className="flex items-center gap-5 mt-10">

              <h3 className="font-semibold">
                Quantity
              </h3>

              <div className="flex items-center gap-3">

                <button
                  onClick={() =>
                    quantity > 1 &&
                    setQuantity(quantity - 1)
                  }
                  className="bg-gray-200 p-3 rounded-lg"
                >
                  <FaMinus />
                </button>

                <span className="text-xl font-bold">
                  {quantity}
                </span>

                <button
                  onClick={() =>
                    setQuantity(quantity + 1)
                  }
                  className="bg-gray-200 p-3 rounded-lg"
                >
                  <FaPlus />
                </button>

              </div>

            </div>

            {/* Buttons */}

            <div className="flex gap-5 mt-12">

              <button
                onClick={handleAddToCart}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl flex justify-center items-center gap-3"
              >
                <FaShoppingCart />

                Add To Cart
              </button>

              <button
                onClick={handleWishlist}
                className={`px-6 rounded-xl text-white ${
                  isInWishlist(product.id)
                    ? "bg-red-500"
                    : "bg-gray-500"
                }`}
              >
                <FaHeart />
              </button>
              

            </div>
            <div className="flex gap-5 mt-12">

  <button>
    Add To Cart
  </button>

  <button>
    <FaHeart />
  </button>

</div>

{/* Specifications */}

<div className="mt-12">

  <h2 className="text-2xl font-bold mb-6">
    Specifications
  </h2>

  <div className="grid grid-cols-2 gap-4">

    {Object.entries(product.specifications).map(
      ([key, value]) => (

        <div
          key={key}
          className="bg-gray-100 rounded-xl p-4"
        >
          <h3 className="font-semibold">
            {key}
          </h3>

          <p className="text-gray-600 mt-1">
            {value}
          </p>
        </div>

      )
    )}

  </div>

</div>

{/* Specifications */}

<div className="mt-12">

   ...

</div>

{/* Delivery & Warranty */}

<div className="grid md:grid-cols-3 gap-4 mt-12">

  <div className="bg-blue-50 rounded-xl p-5 text-center">
    <h3 className="font-bold">
      🚚 Free Delivery
    </h3>

    <p className="text-sm mt-2">
      Delivery in 3–5 business days.
    </p>
  </div>

  <div className="bg-green-50 rounded-xl p-5 text-center">
    <h3 className="font-bold">
      🛡 1 Year Warranty
    </h3>

    <p className="text-sm mt-2">
      Manufacturer warranty included.
    </p>
  </div>

  <div className="bg-orange-50 rounded-xl p-5 text-center">
    <h3 className="font-bold">
      ↩ 7-Day Replacement
    </h3>

    <p className="text-sm mt-2">
      Hassle-free replacement policy.
    </p>
  </div>

</div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}