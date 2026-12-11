import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const API_BASE = "http://localhost:3002";

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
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
      const { data } = await axios.post(`${API_BASE}/signup`, formData, {
        withCredentials: true,
      });

      if (data?.success) {
        // Naye signup ke waqt purana cached name hatayein aur naya username store karein
        localStorage.removeItem("userName");
        const signedUpName =
          data?.user?.name ||
          data?.user?.username ||
          formData.username ||
          "";
        if (signedUpName) {
          localStorage.setItem("userName", signedUpName);
        }

        setSuccessMsg(data.message || "Account created successfully.");
        setTimeout(() => {
          navigate("/");
        }, 700);
      } else {
        setErrorMsg(data?.message || "Signup failed.");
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
        <h2>Create TradeNest Account</h2>
        <p className="tradenest-auth-sub">
          Sign up to access your watchlist, orders, and holdings.
        </p>

        {errorMsg && <div className="tradenest-auth-error">{errorMsg}</div>}
        {successMsg && (
          <div className="tradenest-auth-success">{successMsg}</div>
        )}

        <form onSubmit={handleSubmit} className="tradenest-auth-form">
          <div className="tradenest-auth-field">
            <label htmlFor="signup-username">Username</label>
            <input
              id="signup-username"
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter username"
              required
            />
          </div>

          <div className="tradenest-auth-field">
            <label htmlFor="signup-email">Email</label>
            <input
              id="signup-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
              required
            />
          </div>

          <div className="tradenest-auth-field">
            <label htmlFor="signup-password">Password</label>
            <input
              id="signup-password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create password"
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-green tradenest-auth-submit"
            disabled={loading}
          >
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <p className="tradenest-auth-footer">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;