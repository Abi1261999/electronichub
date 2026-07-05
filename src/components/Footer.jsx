import { Link } from "react-router-dom";

import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaPaperPlane,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white mt-20">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand */}

          <div className="lg:col-span-2">

            <h2 className="text-3xl font-bold">

              <span className="text-blue-500">
                Electro
              </span>

              Hub

            </h2>

            <p className="text-gray-400 mt-5 leading-7">

              Discover premium smartwatches,
              earbuds, headphones and speakers
              designed for everyday life.

            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="font-semibold text-lg mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3">

              <li>
                <Link
                  to="/"
                  className="hover:text-blue-400 transition"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/products"
                  className="hover:text-blue-400 transition"
                >
                  Products
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className="hover:text-blue-400 transition"
                >
                  About
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="hover:text-blue-400 transition"
                >
                  Contact
                </Link>
              </li>

            </ul>

          </div>

          {/* Categories */}

          <div>

            <h3 className="font-semibold text-lg mb-5">
              Categories
            </h3>

            <ul className="space-y-3 text-gray-300">

              <li>Smartwatches</li>

              <li>Earbuds</li>

              <li>Speakers</li>

              <li>Headphones</li>

            </ul>

          </div>

          {/* Newsletter */}

          <div>

            <h3 className="font-semibold text-lg mb-5">
              Newsletter
            </h3>

            <div className="flex">

              <input
                type="email"
                placeholder="Your Email"
                className="
                flex-1
                px-4
                py-3
                rounded-l-xl
                text-black
                outline-none
                "
              />

              <button
                className="
                bg-blue-600
                hover:bg-blue-700
                px-5
                rounded-r-xl
                transition
                "
              >
                <FaPaperPlane />
              </button>

            </div>

            <div className="flex gap-4 mt-8 text-xl">

              <FaFacebook className="cursor-pointer hover:text-blue-500 transition" />

              <FaInstagram className="cursor-pointer hover:text-pink-500 transition" />

              <FaTwitter className="cursor-pointer hover:text-sky-400 transition" />

              <FaLinkedin className="cursor-pointer hover:text-blue-400 transition" />

            </div>

          </div>

        </div>

        <hr className="border-slate-700 my-10" />

        <div className="flex flex-col md:flex-row justify-between items-center text-gray-400">

          <p>
            © 2026 ElectroHub. All Rights Reserved.
          </p>

          <div className="flex gap-6 mt-4 md:mt-0">

            <a href="#">Privacy Policy</a>

            <a href="#">Terms</a>

          </div>

        </div>

      </div>

    </footer>
  );
}