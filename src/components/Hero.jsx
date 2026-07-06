import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white">
      <motion.div
        aria-hidden="true"
        animate={{
          y: [0, -18, 0],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-20 top-12 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl sm:h-80 sm:w-80"
      />

      <motion.div
        aria-hidden="true"
        animate={{
          y: [0, 22, 0],
          x: [0, 12, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl"
      />

      <div className="relative mx-auto flex max-w-7xl flex-col-reverse items-center justify-between gap-12 px-6 py-16 sm:py-20 md:flex-row lg:py-24">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center md:text-left"
        >
          <p className="text-xs uppercase tracking-[0.35em] text-blue-300 sm:text-sm">
            Next Generation Electronics
          </p>

          <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Smart Gadgets
            <br />
            Built For
            <span className="text-blue-400"> Everyday Life</span>
          </h1>

          <p className="mx-auto mt-6 max-w-lg text-base text-gray-300 sm:text-lg md:mx-0">
            Discover premium smartwatches, earbuds, speakers, and accessories
            designed to make every moment smarter.
          </p>

          <Link
            to="/products"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-blue-600 px-8 py-4 font-semibold shadow-lg shadow-blue-600/30 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700"
          >
            Shop Now
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-1 justify-center"
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-full max-w-sm rounded-[2rem] bg-white/10 p-3 shadow-2xl ring-1 ring-white/10 backdrop-blur sm:max-w-md"
          >
            <img
              src="https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=700"
              alt="Smart Watch"
              className="aspect-[4/3] w-full rounded-3xl object-cover"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}