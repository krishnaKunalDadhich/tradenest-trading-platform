import React from "react";
import { Link } from "react-router-dom";

const DASHBOARD_URL =
  process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3000";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom sticky-top py-2">
      <div className="container">
        <Link className="navbar-brand fw-bold text-primary fs-4" to="/">
          <img
            src="media/images/logo.png"
            alt="logo"
            width="30"
            height="30"
            className="d-inline-block align-text-top me-2"
          />
          TRADENEST
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center gap-lg-3">
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to="/about">
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active" to="/products">
                Products
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active" to="/pricing">
                Pricing
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active" to="/support">
                Support
              </Link>
            </li>
            <li className="nav-item">
              <a
                className="btn btn-outline-primary btn-sm px-3"
                href={`${DASHBOARD_URL}/login`}
              >
                Login
              </a>
            </li>
            <li className="nav-item">
              <a
                className="btn btn-primary btn-sm px-3"
                href={`${DASHBOARD_URL}/signup`}
              >
                Open Account
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;