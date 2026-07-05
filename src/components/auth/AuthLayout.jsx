import { motion } from "framer-motion";


export default function AuthLayout({ title, subtitle, children }) {
  return (
    <section className="min-h-[90vh] bg-slate-100 dark:bg-slate-900 flex items-center justify-center px-6 py-12">

      <div className="max-w-6xl w-full grid lg:grid-cols-2 bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-2xl">

        {/* Left Side */}

        <motion.div
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: .6 }}
          className="
            hidden
            lg:flex
            flex-col
            justify-center
            bg-gradient-to-br
            from-blue-600
            to-indigo-700
            text-white
            p-16
          "
        >
          <h1 className="text-5xl font-extrabold">
            ElectroHub
          </h1>

          <p className="mt-6 text-lg leading-8 text-blue-100">
            Premium smart electronics for everyday life.
            Shop the latest Smartwatches, Earbuds,
            Speakers and Headphones with modern
            technology and premium quality.
          </p>

          <img
            src="https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=900"
            alt="Smartwatch"
            className="
              mt-12
              rounded-3xl
              shadow-2xl
              object-cover
              h-80
            "
          />
        </motion.div>

        {/* Right Side */}

        <motion.div
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: .6 }}
          className="p-8 md:p-14"
        >

          <h2 className="text-4xl font-bold dark:text-white">
            {title}
          </h2>

          <p className="mt-3 text-gray-500">
            {subtitle}
          </p>

          <div className="mt-10">
            {children}
          </div>

        </motion.div>

      </div>

    </section>
  );
}