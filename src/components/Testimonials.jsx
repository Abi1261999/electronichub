import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import testimonials from "../data/testimonials";

export default function Testimonials() {
  return (
    <section className="bg-gray-50 py-16 dark:bg-slate-900 sm:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true }}
          className="mb-10 text-center sm:mb-14"
        >
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            What Our Customers Say
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-gray-500 dark:text-gray-300">
            Trusted by thousands of happy customers.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3 lg:gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
              }}
              className="rounded-2xl bg-white p-6 shadow-lg transition hover:shadow-2xl dark:bg-slate-800 sm:p-8"
            >
              <div className="flex gap-1 text-yellow-400 mb-5">
                {[...Array(item.rating)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              <p className="text-gray-600 leading-7 dark:text-gray-300">
                "{item.review}"
              </p>

              <div className="flex items-center gap-4 mt-8">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-full object-cover"
                />

                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">
                    {item.name}
                  </h4>

                  <p className="text-gray-500 text-sm">
                    {item.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}