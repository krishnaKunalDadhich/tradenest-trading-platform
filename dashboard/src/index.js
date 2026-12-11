import React, { useState, useEffect, useCallback } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import axios from "axios";
import "./index.css";
import "./Auth.css";
import Home from "./components/Home";
import Login from "./Login";
import Signup from "./Signup";

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:3002";

// Global Axios defaults — har request ke saath cookie & base URL automatically jayega
axios.defaults.baseURL = API_BASE;
axios.defaults.withCredentials = true;

const ProtectedHome = () => {
  const [authState, setAuthState] = useState({
    loading: true,
    authenticated: false,
    user: null,
  });

  const verifySession = useCallback(async () => {
    try {
      const { data } = await axios.post("/verify-user", {});
      if (data?.status) {
        setAuthState({
          loading: false,
          authenticated: true,
          user: data.user || "User",
        });
      } else {
        setAuthState({
          loading: false,
          authenticated: false,
          user: null,
        });
      }
    } catch (err) {
      console.error("Session verification error:", err);
      setAuthState({
        loading: false,
        authenticated: false,
        user: null,
      });
    }
  }, []);

  useEffect(() => {
    verifySession();
  }, [verifySession]);

  if (authState.loading) {
    return (
      <div style={{ padding: "24px", fontSize: "14px", color: "#555" }}>
        Checking session...
      </div>
    );
  }

  if (!authState.authenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Home currentUser={authState.user} />;
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/*" element={<ProtectedHome />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);