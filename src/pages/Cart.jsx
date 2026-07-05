import { Link } from "react-router-dom";
import {
  FaTrash,
  FaMinus,
  FaPlus,
} from "react-icons/fa";

import { useCart } from "../context/CartContext";

export default function Cart() {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
  } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <section className="py-20">
        <div className="max-w-4xl mx-auto text-center">

          <h1 className="text-4xl font-bold">
            Your Cart is Empty
          </h1>

          <p className="text-gray-500 mt-4">
            Looks like you haven't added any products yet.
          </p>

          <Link
            to="/products"
            className="inline-block mt-8 bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700"
          >
            Continue Shopping
          </Link>

        </div>
      </section>
    );
  }

  return (
    <section className="py-16">

      <div className="max-w-7xl mx-auto px-6">

        <h1 className="text-4xl font-bold mb-10">
          Shopping Cart
        </h1>

        <div className="grid lg:grid-cols-3 gap-10">

          {/* Cart Items */}

          <div className="lg:col-span-2 space-y-6">

            {cart.map((item) => (

              <div
                key={item.id}
                className="flex flex-col md:flex-row items-center gap-6 bg-white shadow rounded-2xl p-5"
              >

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-40 h-40 object-cover rounded-xl"
                />

                <div className="flex-1">

                  <h2 className="text-2xl font-semibold">
                    {item.name}
                  </h2>

                  <p className="text-blue-600 mt-2">
                    {item.category}
                  </p>

                  <p className="text-2xl font-bold mt-3">
                    ₹{item.price}
                  </p>

                  {/* Quantity */}

                  <div className="flex items-center gap-3 mt-5">

                    <button
                      onClick={() =>
                        decreaseQuantity(item.id)
                      }
                      className="bg-gray-200 p-2 rounded"
                    >
                      <FaMinus />
                    </button>

                    <span className="font-bold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        increaseQuantity(item.id)
                      }
                      className="bg-gray-200 p-2 rounded"
                    >
                      <FaPlus />
                    </button>

                  </div>

                </div>

                <button
                  onClick={() =>
                    removeFromCart(item.id)
                  }
                  className="text-red-500 text-2xl"
                >
                  <FaTrash />
                </button>

              </div>

            ))}

          </div>

          {/* Summary */}

          <div className="bg-white shadow rounded-2xl p-6 h-fit">

            <h2 className="text-2xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between mb-4">
              <span>Total Items</span>

              <span>
                {cart.reduce(
                  (total, item) =>
                    total + item.quantity,
                  0
                )}
              </span>
            </div>

            <div className="flex justify-between text-xl font-bold">

              <span>Total</span>

              <span>
                ₹{total}
              </span>

            </div>

            <button
              className="mt-8 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl"
            >
              Proceed to Checkout
            </button>

            <button
              onClick={clearCart}
              className="mt-4 w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl"
            >
              Clear Cart
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}