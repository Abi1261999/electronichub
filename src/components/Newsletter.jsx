import { useState } from "react";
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
    <section className="py-20 bg-slate-900 text-white">
      <div className="max-w-4xl mx-auto px-6 text-center">

        <h2 className="text-4xl font-bold">
          Stay Updated
        </h2>

        <p className="text-gray-300 mt-4">
          Subscribe to receive the latest product launches,
          exclusive offers and exciting discounts.
        </p>

        <form
          onSubmit={handleSubscribe}
          className="mt-10 flex flex-col md:flex-row gap-4"
        >
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-5 py-4 rounded-xl text-black outline-none"
          />

          <button
            className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-semibold transition"
          >
            Subscribe
          </button>

        </form>

      </div>
    </section>
  );
}