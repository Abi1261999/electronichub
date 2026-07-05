import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Load logged-in user when app starts
  useEffect(() => {
    const currentUser = localStorage.getItem("electrohub-current-user");

    if (currentUser) {
      setUser(JSON.parse(currentUser));
    }
  }, []);

  // Signup
  const signup = (newUser) => {
    localStorage.setItem(
      "electrohub-user",
      JSON.stringify(newUser)
    );
  };

  // Login
const login = (email, password) => {

  // ==========================
  // Permanent Demo Account
  // ==========================

  if (
    email === "demo@electrohub.com" &&
    password === "Demo@123"
  ) {
    const demoUser = {
      name: "Demo User",
      email: "demo@electrohub.com",
      password: "Demo@123",
    };

    localStorage.setItem(
      "electrohub-current-user",
      JSON.stringify(demoUser)
    );

    setUser(demoUser);

    toast.success("Welcome Demo User 👋");

    return true;
  }

  // ==========================
  // Existing User Login
  // ==========================

  const savedUser = JSON.parse(
    localStorage.getItem("electrohub-user")
  );

  if (!savedUser) {
    toast.error("No account found. Please sign up first.");
    return false;
  }

  if (
    savedUser.email !== email ||
    savedUser.password !== password
  ) {
    toast.error("Invalid email or password.");
    return false;
  }

  localStorage.setItem(
    "electrohub-current-user",
    JSON.stringify(savedUser)
  );

  setUser(savedUser);

  toast.success(`Welcome ${savedUser.name} 👋`);

  return true;
};

  // Logout
  const logout = () => {
    localStorage.removeItem("electrohub-current-user");
    setUser(null);
    toast.success("Logged out successfully.");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        signup,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);