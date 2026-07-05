import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaUserCircle,
  FaHeart,
  FaShoppingCart,
  FaSignOutAlt,
  FaChevronDown,
} from "react-icons/fa";

export default function UserDropdown({ user, logout }) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>

      <button
        onClick={() => setOpen(!open)}
        className="
          flex
          items-center
          gap-2
          px-3
          py-2
          rounded-xl
          hover:bg-gray-100
          dark:hover:bg-slate-800
          transition
        "
      >
        <FaUserCircle className="text-2xl text-blue-600" />

        <span className="font-medium dark:text-white">
          {user.name.split(" ")[0]}
        </span>

        <FaChevronDown
          className={`transition ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (

        <div
          className="
            absolute
            right-0
            mt-3
            w-64
            rounded-2xl
            bg-white
            dark:bg-slate-800
            shadow-2xl
            border
            dark:border-slate-700
            overflow-hidden
            z-50
          "
        >

          <div className="p-5 border-b dark:border-slate-700">

            <h3 className="font-bold dark:text-white">
              Hello 👋
            </h3>

            <p className="text-gray-500 text-sm mt-1">
              {user.email}
            </p>

          </div>

          <Link
            to="/wishlist"
            className="
              flex
              items-center
              gap-3
              px-5
              py-4
              hover:bg-gray-100
              dark:hover:bg-slate-700
            "
          >
            <FaHeart />

            Wishlist
          </Link>

          <Link
            to="/cart"
            className="
              flex
              items-center
              gap-3
              px-5
              py-4
              hover:bg-gray-100
              dark:hover:bg-slate-700
            "
          >
            <FaShoppingCart />

            Cart
          </Link>

          <button
            onClick={logout}
            className="
              w-full
              flex
              items-center
              gap-3
              px-5
              py-4
              text-red-500
              hover:bg-red-50
              dark:hover:bg-red-900/20
            "
          >
            <FaSignOutAlt />

            Logout
          </button>

        </div>

      )}

    </div>
  );
}