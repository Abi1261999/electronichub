// Navbar.jsx

import { Link, NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import UserDropdown from "./UserDropdown";

import {
  FaBars,
  FaTimes,
  FaShoppingCart,
  FaHeart,
  FaSearch,
} from "react-icons/fa";

import ThemeToggle from "./ThemeToggle";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navigate = useNavigate();

  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  const links = [
    {
      to: "/",
      label: "Home",
    },
    {
      to: "/products",
      label: "Products",
    },
    {
      to: "/about",
      label: "About",
    },
    {
      to: "/contact",
      label: "Contact",
    },
  ];

  const navClass = ({ isActive }) =>
    `
      relative
      font-medium
      transition-all
      duration-300
      ${
        isActive
          ? "text-blue-600"
          : "text-gray-700 dark:text-gray-200 hover:text-blue-600"
      }
      after:absolute
      after:left-0
      after:-bottom-1
      after:h-0.5
      after:bg-blue-600
      after:transition-all
      after:duration-300
      ${
        isActive
          ? "after:w-full"
          : "after:w-0 hover:after:w-full"
      }
    `;

  const totalQty = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav
      className={`
        sticky
        top-0
        z-50
        backdrop-blur-md
        transition-all
        duration-300
        border-b
        ${
          scrolled
            ? "bg-white/95 dark:bg-slate-900/95 shadow-lg border-gray-200 dark:border-slate-700"
            : "bg-white/80 dark:bg-slate-900/80 border-transparent"
        }
      `}
    >
      <div
        className="
          max-w-7xl
          mx-auto
          h-16
          px-4
          flex
          items-center
          justify-between
          sm:h-20
          sm:px-6
        "
      >
        {/* Logo */}

        <Link
          to="/"
          className="
            text-2xl
            font-extrabold
            tracking-tight
            sm:text-3xl
          "
        >
          <span className="text-blue-600">
            Electro
          </span>

          <span className="text-slate-900 dark:text-white">
            Hub
          </span>
        </Link>

        {/* Desktop Navigation */}

        <div
          className="
            hidden
            md:flex
            items-center
            gap-8
          "
        >
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={navClass}
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Desktop Right Section */}

        <div
          className="
            hidden
            md:flex
            items-center
            gap-3
          "
        >
          {/* Search */}

          <button
            className="
              w-10
              h-10
              rounded-full
              flex
              items-center
              justify-center
              hover:bg-gray-100
              dark:hover:bg-slate-800
              transition
            "
          >
            <FaSearch />
          </button>

          {/* Wishlist */}

          <Link
            to="/wishlist"
            className="
              relative
              w-10
              h-10
              rounded-full
              flex
              items-center
              justify-center
              hover:bg-gray-100
              dark:hover:bg-slate-800
              transition
            "
          >
            <FaHeart
              className={`text-lg ${
                wishlist.length
                  ? "text-red-500"
                  : ""
              }`}
            />

            {wishlist.length > 0 && (
              <span
                className="
                  absolute
                  -top-2
                  -right-2
                  w-5
                  h-5
                  rounded-full
                  bg-red-500
                  text-white
                  text-[10px]
                  flex
                  items-center
                  justify-center
                "
              >
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Cart */}

          <Link
            to="/cart"
            className="
              relative
              w-10
              h-10
              rounded-full
              flex
              items-center
              justify-center
              hover:bg-gray-100
              dark:hover:bg-slate-800
              transition
            "
          >
            <FaShoppingCart className="text-lg hover:text-blue-600 transition" />

            {totalQty > 0 && (
              <span
                className="
                  absolute
                  -top-2
                  -right-2
                  w-5
                  h-5
                  rounded-full
                  bg-blue-600
                  text-white
                  text-[10px]
                  flex
                  items-center
                  justify-center
                "
              >
                {totalQty}
              </span>
            )}
          </Link>
                    {/* Authentication */}

          {user ? (
            <UserDropdown
              user={user}
              logout={handleLogout}
            />
          ) : (
            <div className="flex items-center gap-3">

              <Link
                to="/login"
                className="
                  font-medium
                  hover:text-blue-600
                  transition
                "
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="
                  bg-blue-600
                  hover:bg-blue-700
                  text-white
                  px-4
                  py-2
                  rounded-lg
                  transition
                "
              >
                Sign Up
              </Link>

            </div>
          )}

          {/* Theme Toggle */}

          <div
            className="
              w-10
              h-10
              rounded-full
              flex
              items-center
              justify-center
              hover:bg-gray-100
              dark:hover:bg-slate-800
              transition
            "
          >
            <ThemeToggle />
          </div>

        </div>

        {/* Mobile Menu Button */}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="
            md:hidden
            w-10
            h-10
            rounded-lg
            flex
            items-center
            justify-center
            hover:bg-gray-100
            dark:hover:bg-slate-800
            transition
          "
        >
          {menuOpen ? (
            <FaTimes />
          ) : (
            <FaBars />
          )}
        </button>

      </div>

      {/* Mobile Menu */}

      <div
        className={`
          md:hidden
          overflow-hidden
          transition-all
          duration-300
          ${
            menuOpen
              ? "max-h-[600px]"
              : "max-h-0"
          }
        `}
      >

        <div
          className="
            bg-white
            dark:bg-slate-900
            border-t
            border-gray-200
            dark:border-slate-700
            shadow-xl
          "
        >

          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `
                  block
                  px-6
                  py-4
                  border-b
                  border-gray-200
                  dark:border-slate-700
                  hover:bg-gray-50
                  dark:hover:bg-slate-800
                  ${
                    isActive
                      ? "text-blue-600 font-semibold"
                      : ""
                  }
                `
              }
            >
              {link.label}
            </NavLink>
          ))}

          {/* Mobile Authentication */}

          <div
            className="
              px-6
              py-5
              space-y-4
            "
          >
            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/wishlist"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-xl bg-gray-100 py-3 font-medium transition hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-700"
              >
                <FaHeart className={wishlist.length ? "text-red-500" : ""} />
                Wishlist
                {wishlist.length > 0 && (
                  <span className="rounded-full bg-red-500 px-2 py-0.5 text-xs text-white">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              <Link
                to="/cart"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-xl bg-gray-100 py-3 font-medium transition hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-700"
              >
                <FaShoppingCart />
                Cart
                {totalQty > 0 && (
                  <span className="rounded-full bg-blue-600 px-2 py-0.5 text-xs text-white">
                    {totalQty}
                  </span>
                )}
              </Link>
            </div>

            {user ? (
              <>
                <p className="font-semibold dark:text-white">
                  👋 {user.name}
                </p>

                <button
                  onClick={() => {
                    handleLogout();
                    setMenuOpen(false);
                  }}
                  className="
                    w-full
                    bg-red-500
                    hover:bg-red-600
                    text-white
                    py-2
                    rounded-lg
                    transition
                  "
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="
                    block
                    w-full
                    text-center
                    border
                    border-gray-300
                    dark:border-slate-600
                    py-2
                    rounded-lg
                    hover:bg-gray-100
                    dark:hover:bg-slate-800
                    transition
                  "
                >
                  Login
                </Link>

                <Link
                  to="/signup"
                  onClick={() => setMenuOpen(false)}
                  className="
                    block
                    w-full
                    text-center
                    bg-blue-600
                    hover:bg-blue-700
                    text-white
                    py-2
                    rounded-lg
                    transition
                  "
                >
                  Sign Up
                </Link>
              </>
            )}

            {/* Theme Toggle */}

            <div className="flex justify-center pt-4">
              <ThemeToggle />
            </div>

          </div>

        </div>

      </div>

    </nav>
  );
}