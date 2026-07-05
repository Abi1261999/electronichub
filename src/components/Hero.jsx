import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1"
        >
          <p className="uppercase tracking-[6px] text-blue-300 text-sm">
            Next Generation Electronics
          </p>

          <h1 className="text-5xl md:text-6xl font-bold mt-5 leading-tight">
            Smart Gadgets
            <br />
            Built For
            <span className="text-blue-400"> Everyday Life</span>
          </h1>

          <p className="mt-6 text-gray-300 text-lg max-w-lg">
            Discover premium smartwatches, earbuds, speakers, and accessories
            designed to make every moment smarter.
          </p>

          <button className="mt-8 bg-blue-600 hover:bg-blue-700 transition px-8 py-4 rounded-full font-semibold">
            Shop Now
          </button>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 flex justify-center"
        >
          <img
            src="https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=700"
            alt="Smart Watch"
            className="rounded-3xl shadow-2xl w-full max-w-md"
          />
        </motion.div>
      </div>
    </section>
  );
}