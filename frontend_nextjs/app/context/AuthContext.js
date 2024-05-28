import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import Cookies from "js-cookie";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkLoggedIn = async () => {
      const authToken = Cookies.get("authToken");
      if (authToken) {
        try {
          const response = await axios.get(
            `${process.env.NEXT_PUBLIC_API_URL}/api/users/check-logged-in`,
            {
              headers: { Authorization: `Bearer ${authToken}` },
            }
          );
          setUser(response.data.user);
        } catch (error) {
          console.error("Error checking logged in status:", error);
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    };

    checkLoggedIn();
  }, []);

  const login = async (username, password) => {
    setLoading(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/users/login`,
        { username, password },
        { withCredentials: true }
      );
      if (response.data.authToken) {
        Cookies.set("authToken", response.data.authToken, {
          expires: 7,
          secure: process.env.NODE_ENV === "production",
          sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax",
        });
        setUser(response.data.user);
        console.log("Login successful");
      } else {
        throw new Error("Login failed: No authToken received");
      }
    } catch (error) {
      console.error("Login failed:", error);
      setUser(null);
    }
    setLoading(false);
  };

  const logout = async () => {
    setLoading(true);
    try {
      // Optional: Add a server endpoint to handle logout and invalidate the authToken
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/users/logout`,
        {},
        {
          headers: { Authorization: `Bearer ${Cookies.get("authToken")}` },
          withCredentials: true,
        }
      );
      Cookies.remove("authToken");
      setUser(null);
      console.log("Logged out successfully");
    } catch (error) {
      console.error("Logout failed:", error);
    }
    setLoading(false);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
