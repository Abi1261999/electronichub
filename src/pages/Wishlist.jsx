import { Link } from "react-router-dom";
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
      <section className="py-20">
        <div className="max-w-4xl mx-auto text-center">

          <FaHeart className="mx-auto text-6xl text-red-500 mb-6" />

          <h1 className="text-4xl font-bold">
            Your Wishlist is Empty
          </h1>

          <p className="text-gray-500 mt-4">
            Save your favourite products here.
          </p>

          <Link
            to="/products"
            className="inline-block mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl"
          >
            Browse Products
          </Link>

        </div>
      </section>
    );
  }

  return (
    <section className="py-16">

      <div className="max-w-7xl mx-auto px-6">

        <h1 className="text-4xl font-bold mb-10">
          My Wishlist
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {wishlist.map((item) => (

            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >

              <img
                src={item.image}
                alt={item.name}
                className="w-full h-60 object-cover"
              />

              <div className="p-5">

                <p className="text-blue-600">
                  {item.category}
                </p>

                <h2 className="text-xl font-bold mt-2">
                  {item.name}
                </h2>

                <div className="flex items-center justify-between mt-4">

                  <span className="text-2xl font-bold">
                    ₹{item.price}
                  </span>

                  <span className="line-through text-gray-500">
                    ₹{item.originalPrice}
                  </span>

                </div>

                <div className="flex gap-3 mt-6">

                  <button
                    onClick={() => {
                      addToCart(item);
                      toast.success("Added to Cart");
                    }}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl flex justify-center items-center gap-2"
                  >
                    <FaShoppingCart />

                    Add to Cart
                  </button>

                  <button
                    onClick={() => {
                      toggleWishlist(item);
                      toast.info("Removed from Wishlist");
                    }}
                    className="bg-red-500 hover:bg-red-600 text-white px-5 rounded-xl"
                  >
                    <FaTrash />
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}