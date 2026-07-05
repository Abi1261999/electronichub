import { motion } from "framer-motion";
import { useState } from "react";
import { toast } from "react-toastify";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast.error("Please fill all fields.");
      return;
    }

    toast.success("Message sent successfully!");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <main className="bg-gray-50 dark:bg-slate-900 min-h-screen">
      <section className="max-w-7xl mx-auto px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h1 className="text-5xl font-bold dark:text-white">
            Contact ElectroHub
          </h1>

          <p className="mt-6 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            We'd love to hear from you. Whether you have a question about products,
            orders, warranty, or anything else, our team is ready to help.
          </p>
        </motion.div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: "📞", title: "Call Us", value: "+91 98765 43210" },
            { icon: "📧", title: "Email", value: "support@electrohub.com" },
            { icon: "📍", title: "Visit Us", value: "Noida, Uttar Pradesh, India" },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8 text-center"
            >
              <div className="text-5xl">{item.icon}</div>
              <h3 className="text-2xl font-bold mt-6 dark:text-white">{item.title}</h3>
              <p className="mt-4 text-gray-600 dark:text-gray-300">{item.value}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-10"
        >
          <h2 className="text-3xl font-bold text-center dark:text-white">Get In Touch</h2>

          <p className="mt-3 text-center text-gray-600 dark:text-gray-300">
            Have a question or feedback? We'd love to hear from you.
          </p>

          <form onSubmit={handleSubmit} className="mt-10 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange}
                className="border rounded-xl px-4 py-3 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
              <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange}
                className="border rounded-xl px-4 py-3 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
            </div>

            <input type="text" name="subject" placeholder="Subject" value={formData.subject} onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />

            <textarea rows="6" name="message" placeholder="Write your message..." value={formData.message} onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />

            <button type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition">
              Send Message
            </button>
          </form>
        </motion.div>
      </section>
    </main>
  );
}
