import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

export default function PromoBanner() {
  return (
    <section className="px-6 py-16 sm:py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mx-auto max-w-7xl overflow-hidden rounded-3xl
                   bg-gradient-to-br
                   from-blue-700
                   via-indigo-700
                   to-slate-900
                   text-white shadow-2xl"
      >
        <div className="grid items-center gap-10 p-6 sm:p-10 md:grid-cols-2 md:p-16">
          <div className="text-center md:text-left">
            <span className="inline-flex rounded-full bg-white/20 px-4 py-2 text-sm">
              Limited Time Offer
            </span>

            <h2 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
              Mega Electronics Sale
            </h2>

            <p className="mt-4 text-lg sm:text-xl">
              Save up to
              <span className="font-bold text-yellow-300">
                {" "}50% OFF
              </span>
            </p>

            <p className="mt-4 text-gray-200">
              Smartwatches, Earbuds, Speakers and Headphones.
            </p>

            <Link
              to="/products"
              className="mt-8 inline-flex items-center justify-center gap-3 rounded-full
                         bg-white px-8 py-4 font-semibold text-blue-700
                         transition hover:-translate-y-1 hover:bg-gray-100"
            >
              Shop Now
              <FaArrowRight />
            </Link>
          </div>

          <div className="flex justify-center">
            <motion.img
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=700"
              alt="Electronics"
              className="aspect-[4/3] w-full max-w-sm rounded-3xl object-cover shadow-2xl"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}