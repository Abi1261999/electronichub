import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import testimonials from "../data/testimonials";

export default function Testimonials() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">

          <h2 className="text-4xl font-bold">
            What Our Customers Say
          </h2>

          <p className="text-gray-500 mt-3">
            Trusted by thousands of happy customers.
          </p>

        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-3 gap-8">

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
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition"
            >
              {/* Stars */}

              <div className="flex gap-1 text-yellow-400 mb-5">

                {[...Array(item.rating)].map((_, i) => (
                  <FaStar key={i} />
                ))}

              </div>

              {/* Review */}

              <p className="text-gray-600 leading-7">
                "{item.review}"
              </p>

              {/* User */}

              <div className="flex items-center gap-4 mt-8">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-full object-cover"
                />

                <div>

                  <h4 className="font-bold">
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