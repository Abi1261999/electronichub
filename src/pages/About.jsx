import { motion } from "framer-motion";

export default function About() {
  return (
    <main className="bg-gray-50 dark:bg-slate-900">

      {/* Hero */}

      <section className="max-w-7xl mx-auto px-6 py-16 sm:py-20">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          viewport={{ once: true }}
          className="text-center"
        >

          <h1 className="text-4xl font-bold dark:text-white sm:text-5xl">
            About ElectroHub
          </h1>

          <p className="mt-6 max-w-3xl mx-auto text-gray-600 dark:text-gray-300 text-lg">
            We bring premium consumer electronics with
            modern technology, affordable pricing and
            exceptional customer experience.
          </p>

        </motion.div>



      </section>

            {/* Our Story */}

      <section className="max-w-7xl mx-auto px-6 py-16 sm:py-20">

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">

          {/* Image */}

          <motion.img
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900"
            alt="Electronics"
            className="h-72 w-full rounded-3xl object-cover shadow-2xl sm:h-[450px]"
          />

          {/* Text */}

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >

            <span className="text-blue-600 font-semibold uppercase tracking-widest">
              Our Story
            </span>

            <h2 className="mt-4 text-3xl font-bold dark:text-white sm:text-4xl">
              Technology That Fits Every Lifestyle
            </h2>

            <p className="mt-6 text-gray-600 dark:text-gray-300 leading-8">
              ElectroHub was founded with a simple vision—to make
              premium consumer electronics accessible to everyone.
              Inspired by leading technology brands, we focus on
              delivering stylish, reliable, and innovative products
              that enhance everyday life.
            </p>

            <p className="mt-6 text-gray-600 dark:text-gray-300 leading-8">
              Whether you're looking for smartwatches, earbuds,
              headphones, or speakers, our carefully selected
              collection combines quality, affordability, and
              modern design to give every customer an exceptional
              shopping experience.
            </p>

          </motion.div>

        </div>

      </section>

      {/* Why Choose Us */}

<section className="max-w-7xl mx-auto px-6 py-16 sm:py-20">

  <div className="text-center">

    <h2 className="text-3xl font-bold dark:text-white sm:text-4xl">
      Why Choose ElectroHub?
    </h2>

    <p className="mt-4 text-gray-600 dark:text-gray-300">
      We are committed to delivering the best shopping experience with
      premium products and trusted services.
    </p>

  </div>

  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-8 mt-12 sm:mt-16">

    {[
      {
        icon: "🚚",
        title: "Free Delivery",
        desc: "Fast and free shipping on eligible orders."
      },
      {
        icon: "🛡️",
        title: "Genuine Products",
        desc: "100% authentic products with manufacturer warranty."
      },
      {
        icon: "⭐",
        title: "24×7 Support",
        desc: "Friendly customer support whenever you need us."
      },
      {
        icon: "💳",
        title: "Secure Payments",
        desc: "Safe checkout with trusted payment gateways."
      }
    ].map((item, index) => (

      <motion.div
        key={index}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        viewport={{ once: true }}
        whileHover={{
          y: -8,
          scale: 1.03,
        }}
        className="
          bg-white
          dark:bg-slate-800
          rounded-2xl
          shadow-lg
          p-8
          text-center
          transition
        "
      >

        <div className="text-5xl">
          {item.icon}
        </div>

        <h3 className="text-xl font-bold mt-6 dark:text-white">
          {item.title}
        </h3>

        <p className="mt-4 text-gray-600 dark:text-gray-300">
          {item.desc}
        </p>

      </motion.div>

    ))}

  </div>

</section>
{/* Statistics */}

<section className="bg-blue-600 py-16 sm:py-20 mt-10">

  <div className="max-w-7xl mx-auto px-6">

    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="text-center"
    >

      <h2 className="text-3xl font-bold text-white sm:text-4xl">
        Trusted by Thousands
      </h2>

      <p className="mt-4 text-blue-100">
        Our commitment to quality and customer satisfaction has
        earned the trust of thousands of shoppers.
      </p>

    </motion.div>

    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8 mt-12 sm:mt-16">

      {[
        {
          number: "5000+",
          title: "Happy Customers",
        },
        {
          number: "250+",
          title: "Premium Products",
        },
        {
          number: "98%",
          title: "Customer Satisfaction",
        },
        {
          number: "4.9★",
          title: "Average Rating",
        },
      ].map((item, index) => (

        <motion.div
          key={index}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: index * 0.15,
          }}
          viewport={{ once: true }}
          whileHover={{
            scale: 1.05,
          }}
          className="
            bg-white/10
            backdrop-blur-md
            rounded-2xl
            p-8
            text-center
            border
            border-white/20
          "
        >

          <h3 className="text-4xl font-extrabold text-white sm:text-5xl">
            {item.number}
          </h3>

          <p className="mt-4 text-blue-100 font-medium">
            {item.title}
          </p>

        </motion.div>

      ))}

    </div>

  </div>

</section>

{/* Mission & Vision */}

<section className="max-w-7xl mx-auto px-6 py-16 sm:py-20">

  <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    transition={{ duration: 0.6 }}
    viewport={{ once: true }}
    className="text-center"
  >

    <h2 className="text-3xl font-bold dark:text-white sm:text-4xl">
      Our Mission & Vision
    </h2>

    <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
      Every product we deliver reflects our commitment to innovation,
      reliability, and customer satisfaction.
    </p>

  </motion.div>

  <div className="grid gap-8 md:grid-cols-2 md:gap-10 mt-12 sm:mt-16">

    {/* Mission */}

    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      whileHover={{
        y: -6,
      }}
      className="
        rounded-3xl
        bg-white
        dark:bg-slate-800
        shadow-xl
        overflow-hidden
      "
    >

      <div className="bg-blue-600 p-6">

        <h3 className="text-2xl font-bold text-white sm:text-3xl">
          🎯 Our Mission
        </h3>

      </div>

      <div className="p-8">

        <p className="text-gray-600 dark:text-gray-300 leading-8">
          Our mission is to make premium consumer electronics
          accessible to everyone by combining innovative
          technology, exceptional quality, stylish design,
          and affordable pricing.
        </p>

      </div>

    </motion.div>

    {/* Vision */}

    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      whileHover={{
        y: -6,
      }}
      className="
        rounded-3xl
        bg-white
        dark:bg-slate-800
        shadow-xl
        overflow-hidden
      "
    >

      <div className="bg-indigo-600 p-6">

        <h3 className="text-2xl font-bold text-white sm:text-3xl">
          🚀 Our Vision
        </h3>

      </div>

      <div className="p-8">

        <p className="text-gray-600 dark:text-gray-300 leading-8">
          Our vision is to become one of the most trusted
          consumer electronics brands by continuously
          delivering innovative products, outstanding
          customer service, and an unforgettable shopping
          experience.
        </p>

      </div>

    </motion.div>

  </div>

</section>

    </main>
  );
}