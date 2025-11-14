import { createContext, useContext, useState, useEffect } from "react";
import * as authApi from "../api/authApi";
import { setAuthToken } from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);

  // Load token + user on startup
  useEffect(() => {
    const initializeUser = async () => {
      try {
        // Apply token to axios
        setAuthToken(token);

        if (!token) {
          // No token → no user
          setUser(null);
          return;
        }

        // Attempt to load cached user first
        const savedUser = localStorage.getItem("user");
        if (savedUser) {
          setUser(JSON.parse(savedUser));
        } else {
          // Validate token by calling backend
          const userData = await authApi.whoami();

          setUser(userData);
          localStorage.setItem("user", JSON.stringify(userData));
        }
      } catch (err) {
        console.error("Auth initialization failed:", err);

        // If token invalid → clear state
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    initializeUser();
  }, [token]);

  // Login a user (USER or BROKER)
  const login = async (email, password) => {
    const res = await authApi.login(email, password);

    // Backend returns:
    // { token, email, role, firstName, lastName }
    const { token: newToken, ...userData } = res;

    // Save to storage
    localStorage.setItem("token", newToken);
    localStorage.setItem("user", JSON.stringify(userData));

    // Update state
    setToken(newToken);
    setUser(userData);
    setAuthToken(newToken);

    return userData;
  };

  // Logout completely
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
    setAuthToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
