import { motion } from "framer-motion";
import {
  FaClock,
  FaHeadphones,
  FaVolumeUp,
  FaGamepad,
} from "react-icons/fa";

const categories = [
  {
    id: 1,
    title: "Smartwatch",
    icon: <FaClock />,
  },
  {
    id: 2,
    title: "Earbuds",
    icon: <FaHeadphones />,
  },
  {
    id: 3,
    title: "Speakers",
    icon: <FaVolumeUp />,
  },
  {
    id: 4,
    title: "Headphones",
    icon: <FaGamepad />,
  },
];

export default function CategorySection() {
  return (
    <section className="bg-gray-50 py-16 dark:bg-slate-900 sm:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true }}
          className="mb-10 text-center sm:mb-12"
        >
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Shop by Category
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-gray-500 dark:text-gray-300">
            Discover our premium collection of smart gadgets.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-4 lg:gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{
                y: -8,
                scale: 1.05,
              }}
              transition={{
                duration: 0.3,
                delay: index * 0.08,
              }}
              className="cursor-pointer rounded-2xl bg-white p-6 text-center shadow-md transition hover:shadow-xl dark:bg-slate-800 sm:p-8"
            >
              <div className="text-5xl text-blue-600 flex justify-center mb-5">
                {category.icon}
              </div>

              <h3 className="text-lg font-semibold text-slate-900 dark:text-white sm:text-xl">
                {category.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}