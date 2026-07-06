import { Link } from "react-router-dom";
import { motion } from "framer-motion";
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
      <section className="px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-4xl text-center"
        >

          <h1 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Your Cart is Empty
          </h1>

          <p className="mt-4 text-gray-500 dark:text-gray-300">
            Looks like you haven't added any products yet.
          </p>

          <Link
            to="/products"
            className="mt-8 inline-block rounded-xl bg-blue-600 px-8 py-3 text-white transition hover:-translate-y-1 hover:bg-blue-700"
          >
            Continue Shopping
          </Link>
        </motion.div>
      </section>
    );
  }

  return (
    <section className="py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-6">
        <h1 className="mb-8 text-center text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl lg:mb-10 lg:text-left">
          Shopping Cart
        </h1>

        <div className="grid gap-8 lg:grid-cols-3 lg:gap-10">
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="flex flex-col gap-5 rounded-2xl bg-white p-5 text-center shadow transition hover:shadow-lg dark:bg-slate-800 sm:flex-row sm:items-center sm:text-left"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="mx-auto h-40 w-full rounded-xl object-cover sm:mx-0 sm:w-40"
                />

                <div className="flex-1">
                  <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
                    {item.name}
                  </h2>

                  <p className="text-blue-600 mt-2">
                    {item.category}
                  </p>

                  <p className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
                    ₹{item.price}
                  </p>

                  <div className="mt-5 flex items-center justify-center gap-3 sm:justify-start">
                    <button
                      onClick={() =>
                        decreaseQuantity(item.id)
                      }
                      className="rounded bg-gray-200 p-2 transition hover:bg-blue-600 hover:text-white dark:bg-slate-700 dark:text-white"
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
                      className="rounded bg-gray-200 p-2 transition hover:bg-blue-600 hover:text-white dark:bg-slate-700 dark:text-white"
                    >
                      <FaPlus />
                    </button>
                  </div>
                </div>

                <button
                  onClick={() =>
                    removeFromCart(item.id)
                  }
                  className="self-center rounded-full p-3 text-2xl text-red-500 transition hover:bg-red-50 dark:hover:bg-red-950/40"
                >
                  <FaTrash />
                </button>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="h-fit rounded-2xl bg-white p-6 shadow dark:bg-slate-800 lg:sticky lg:top-24"
          >
            <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-white">
              Order Summary
            </h2>

            <div className="mb-4 flex justify-between text-gray-600 dark:text-gray-300">
              <span>Total Items</span>

              <span>
                {cart.reduce(
                  (total, item) =>
                    total + item.quantity,
                  0
                )}
              </span>
            </div>

            <div className="flex justify-between text-xl font-bold text-slate-900 dark:text-white">
              <span>Total</span>

              <span>
                ₹{total}
              </span>

            </div>

            <button className="mt-8 w-full rounded-xl bg-green-600 py-3 text-white transition hover:-translate-y-1 hover:bg-green-700">
              Proceed to Checkout
            </button>

            <button
              onClick={clearCart}
              className="mt-4 w-full rounded-xl bg-red-500 py-3 text-white transition hover:-translate-y-1 hover:bg-red-600"
            >
              Clear Cart
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}