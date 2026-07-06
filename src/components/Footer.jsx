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
    <footer className="bg-slate-950 text-white">

      <div className="mx-auto max-w-7xl px-6 py-14 sm:py-16">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">

          {/* Brand */}

          <div className="lg:col-span-2">

            <h2 className="text-3xl font-bold">

              <span className="text-blue-500">
                Electro
              </span>

              Hub

            </h2>

            <p className="mt-5 max-w-md text-gray-400 leading-7">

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

            <div className="flex min-w-0">

              <input
                type="email"
                placeholder="Your Email"
                className="
                min-w-0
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

              <FaFacebook className="cursor-pointer transition hover:-translate-y-1 hover:text-blue-500" />

              <FaInstagram className="cursor-pointer transition hover:-translate-y-1 hover:text-pink-500" />

              <FaTwitter className="cursor-pointer transition hover:-translate-y-1 hover:text-sky-400" />

              <FaLinkedin className="cursor-pointer transition hover:-translate-y-1 hover:text-blue-400" />

            </div>

          </div>

        </div>

        <hr className="border-slate-700 my-10" />

        <div className="flex flex-col items-center justify-between gap-4 text-center text-gray-400 md:flex-row md:text-left">

          <p>
            © 2026 ElectroHub. All Rights Reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-6">

            <a href="#">Privacy Policy</a>

            <a href="#">Terms</a>

          </div>

        </div>

      </div>

    </footer>
  );
}