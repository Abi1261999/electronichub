import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("Please enter your email.");
      return;
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      toast.warning("Please enter a valid email.");
      return;
    }

    toast.success("🎉 Successfully subscribed!");

    setEmail("");
  };

  return (
    <section className="relative overflow-hidden bg-slate-900 py-16 text-white sm:py-20">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        viewport={{ once: true }}
        className="mx-auto max-w-4xl px-6 text-center"
      >
        <h2 className="text-3xl font-bold sm:text-4xl">
          Stay Updated
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-gray-300">
          Subscribe to receive the latest product launches,
          exclusive offers and exciting discounts.
        </p>

        <form
          onSubmit={handleSubscribe}
          className="mx-auto mt-10 flex max-w-3xl flex-col gap-4 sm:flex-row"
        >
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="min-w-0 flex-1 rounded-xl px-5 py-4 text-black outline-none ring-1 ring-transparent transition focus:ring-2 focus:ring-blue-400"
          />

          <button
            className="rounded-xl bg-blue-600 px-8 py-4 font-semibold transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700"
          >
            Subscribe
          </button>
        </form>
      </motion.div>
    </section>
  );
}