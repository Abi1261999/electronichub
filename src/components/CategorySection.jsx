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
    <section className="py-20 bg-gray-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">
            Shop by Category
          </h2>

          <p className="text-gray-500 mt-3">
            Discover our premium collection of smart gadgets.
          </p>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          {categories.map((category) => (
            <motion.div
              key={category.id}
              whileHover={{
                y: -10,
                scale: 1.05,
              }}
              transition={{
                duration: 0.3,
              }}
              className="bg-white dark:bg-slate-800 rounded-2xl shadow-md hover:shadow-xl transition p-8 text-center cursor-pointer"
            >
              <div className="text-5xl text-blue-600 flex justify-center mb-5">
                {category.icon}
              </div>

              <h3 className="text-xl font-semibold">
                {category.title}
              </h3>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}