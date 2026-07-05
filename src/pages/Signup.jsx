import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "react-toastify";
import AuthLayout from "../components/auth/AuthLayout";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const validate = () => {
    const err = {};

    if (!formData.name.trim()) err.name = "Full name is required";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      err.email = "Enter a valid email";

    if (!/^\d{10}$/.test(formData.phone))
      err.phone = "Enter a valid 10-digit phone number";

    if (formData.password.length < 6)
      err.password = "Password must be at least 6 characters";

    if (formData.password !== formData.confirmPassword)
      err.confirmPassword = "Passwords do not match";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      toast.error("Please fix the highlighted fields.");
      return;
    }

   signup({
  name: formData.name,
  email: formData.email,
  phone: formData.phone,
  password: formData.password,
});

    toast.success("Account created successfully!");
    setTimeout(() => navigate("/login"), 1200);
  };

  const inputClass =
    "w-full mt-2 rounded-xl border px-4 py-3 outline-none transition focus:ring-2 focus:ring-blue-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white";

  return (
    <AuthLayout
      title="Create Account 🚀"
      subtitle="Join ElectroHub and start shopping today"
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        {[
          ["name", "Full Name", "text"],
          ["email", "Email", "email"],
          ["phone", "Phone Number", "tel"],
        ].map(([name, label, type]) => (
          <div key={name}>
            <label className="font-medium dark:text-white">{label}</label>
            <input
              type={type}
              name={name}
              value={formData[name]}
              onChange={handleChange}
              className={inputClass}
            />
            {errors[name] && <p className="mt-1 text-sm text-red-500">{errors[name]}</p>}
          </div>
        ))}

        <div>
          <label className="font-medium dark:text-white">Password</label>
          <div className="relative mt-2">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={inputClass + " pr-12 mt-0"}
            />
            <button type="button" onClick={()=>setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
              {showPassword ? <FaEyeSlash/>:<FaEye/>}
            </button>
          </div>
          {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password}</p>}
        </div>

        <div>
          <label className="font-medium dark:text-white">Confirm Password</label>
          <div className="relative mt-2">
            <input
              type={showConfirm ? "text" : "password"}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className={inputClass + " pr-12 mt-0"}
            />
            <button type="button" onClick={()=>setShowConfirm(!showConfirm)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
              {showConfirm ? <FaEyeSlash/>:<FaEye/>}
            </button>
          </div>
          {errors.confirmPassword && <p className="mt-1 text-sm text-red-500">{errors.confirmPassword}</p>}
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Create Account
        </button>

        <p className="text-center dark:text-gray-300">
          Already have an account?
          <Link to="/login" className="ml-2 font-semibold text-blue-600 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
