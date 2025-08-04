import React, { createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext();

function parseJwt(token) {
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch (e) {
    return null;
  }
}

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRole] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));

  useEffect(() => {
    checkTokenOnLoad();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      checkTokenValidity();
    }, 60 * 1000);
    return () => clearInterval(interval);
  }, [token]);

  const checkTokenOnLoad = async () => {
    const storedToken = localStorage.getItem("token");
    const storedRole = localStorage.getItem("role");
    if (storedToken) {
      const decoded = parseJwt(storedToken);
      if (decoded && decoded.exp * 1000 > Date.now()) {
        setIsAuthenticated(true);
        setRole(storedRole);
        setToken(storedToken);
      } else {
        await tryRefreshToken();
      }
    }
  };

  const checkTokenValidity = async () => {
    if (!token) return;
    const decoded = parseJwt(token);
    if (!decoded || decoded.exp * 1000 < Date.now()) {
      await tryRefreshToken();
    }
  };

  const tryRefreshToken = async () => {
    try {
      const response = await fetch("http://localhost:5005/api/use/refresh-token", {
        method: "POST",
        credentials: "include",
      });
      const res = await response.json();
      if (res.success && res.token) {
        localStorage.setItem("token", res.token);
        localStorage.setItem("role", res.role);
        setIsAuthenticated(true);
        setRole(res.role);
        setToken(res.token);
      } else {
        logout();
      }
    } catch (error) {
      logout();
    }
  };

  const login = async (email, password) => {
    try {
      const response = await fetch("http://localhost:5005/api/use/loginUser", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        credentials: "include",
      });
      const res = await response.json();
      if (res.success) {
        localStorage.setItem("token", res.token);
        localStorage.setItem("role", res.role);
        setIsAuthenticated(true);
        setRole(res.role);
        setToken(res.token);
        if (res.role === "admin") {
          navigate("/admin-dashboard");
        } else {
          navigate("/user-dashboard");
        }
        return true;
      } else {
        alert(res.message);
        return false;
      }
    } catch (error) {
      alert("An error occurred during login.");
      return false;
    }
  };

  const logout = async () => {
    try {
      await fetch("http://localhost:5005/api/use/logout", {
        method: "POST",
        credentials: "include",
      });
    } catch (e) {}
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setIsAuthenticated(false);
    setRole(null);
    setToken(null);
    navigate("/login");
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, role, login, logout, token }}>
      {children}
    </AuthContext.Provider>
  );
}; 