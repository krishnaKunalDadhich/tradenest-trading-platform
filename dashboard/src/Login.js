import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const API_BASE = "http://localhost:3002";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    setLoading(true);

    try {
      const { data } = await axios.post(`${API_BASE}/login`, formData, {
        withCredentials: true,
      });

      if (data?.success) {
        // Purana userName cache hatayein; agar response me naya naam aaye to set karein
        localStorage.removeItem("userName");
        const loggedName =
          data?.user?.name ||
          data?.user?.username ||
          data?.username ||
          data?.name ||
          "";
        if (loggedName) {
          localStorage.setItem("userName", loggedName);
        }

        setSuccessMsg(data.message || "Logged in successfully.");
        setTimeout(() => {
          navigate("/");
        }, 700);
      } else {
        setErrorMsg(data?.message || "Invalid credentials.");
      }
    } catch (err) {
      setErrorMsg(
        err.response?.data?.message || "Unable to connect to server (3002)."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="tradenest-auth-page">
      <div className="tradenest-auth-card">
        <h2>Login to TradeNest</h2>
        <p className="tradenest-auth-sub">
          Enter your email and password to continue.
        </p>

        {errorMsg && <div className="tradenest-auth-error">{errorMsg}</div>}
        {successMsg && (
          <div className="tradenest-auth-success">{successMsg}</div>
        )}

        <form onSubmit={handleSubmit} className="tradenest-auth-form">
          <div className="tradenest-auth-field">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
              required
            />
          </div>

          <div className="tradenest-auth-field">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-blue tradenest-auth-submit"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="tradenest-auth-footer">
          New to TradeNest? <Link to="/signup">Create an account</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;