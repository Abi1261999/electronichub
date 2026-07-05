import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

export default function PromoBanner() {
  return (
    <section className="py-20 px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto rounded-3xl overflow-hidden
                   bg-gradient-to-r
                   from-blue-700
                   via-indigo-700
                   to-slate-900
                   text-white"
      >
        <div className="grid md:grid-cols-2 items-center gap-10 p-10 md:p-16">
          {/* Left Side */}
          <div>
            <span className="bg-white/20 px-4 py-2 rounded-full text-sm">
              Limited Time Offer
            </span>

            <h2 className="text-4xl md:text-5xl font-bold mt-6 leading-tight">
              Mega Electronics Sale
            </h2>

            <p className="text-xl mt-4">
              Save up to
              <span className="font-bold text-yellow-300">
                {" "}50% OFF
              </span>
            </p>

            <p className="mt-4 text-gray-200">
              Smartwatches, Earbuds, Speakers and Headphones.
            </p>

            <button
              className="mt-8 bg-white text-blue-700
                         px-8 py-4 rounded-full
                         font-semibold flex items-center gap-3
                         hover:bg-gray-100 transition"
            >
              Shop Now
              <FaArrowRight />
            </button>
          </div>

          {/* Right Side */}
          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=700"
              alt="Electronics"
              className="rounded-3xl shadow-2xl max-w-sm w-full"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}