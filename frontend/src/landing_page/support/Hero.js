import React, { useState } from "react";

function Hero() {
  const [query, setQuery] = useState("");

  const quickLinks = [
    "Account verification",
    "Segment activation",
    "Margin & leverage rules",
    "Kite workspace guide",
  ];

  return (
    <section
      className="py-5 text-white"
      style={{ backgroundColor: "#387ed1" }}
    >
      <div className="container py-2">
        {/* Top Bar */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-2">
          <span className="fw-semibold fs-5">TradeNest Help Center</span>
          <a
            href="#tickets"
            className="text-white text-decoration-none small px-3 py-1 rounded-pill d-inline-flex align-items-center gap-2"
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.14)",
              border: "1px solid rgba(255, 255, 255, 0.25)",
            }}
          >
            <span>View active support tickets</span>
            <span>→</span>
          </a>
        </div>

        <div className="row g-4 align-items-center">
          {/* Left: Search & Quick Pills */}
          <div className="col-12 col-lg-7">
            <h1 className="fs-3 fw-semibold mb-3">
              Search guides, troubleshoot issues, or raise a support ticket
            </h1>

            <div className="bg-white rounded-3 p-2 d-flex align-items-center shadow-sm mb-3">
              <input
                type="text"
                className="form-control border-0 shadow-none"
                placeholder="e.g. How do I enable F&O segment or reset my 2FA?"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                type="button"
                className="btn btn-primary px-4 fw-medium"
                style={{ backgroundColor: "#387ed1", borderColor: "#387ed1" }}
              >
                Search
              </button>
            </div>

            <div className="d-flex flex-wrap align-items-center gap-2">
              <span className="small opacity-75 me-1">Popular:</span>
              {quickLinks.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setQuery(item)}
                  className="btn btn-sm text-white rounded-pill px-3 py-1 border-0"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.14)",
                    fontSize: "0.82rem",
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Clean System Notices */}
          <div className="col-12 col-lg-5 ps-lg-5">
            <div
              className="p-4 rounded-3"
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.10)",
                border: "1px solid rgba(255, 255, 255, 0.18)",
              }}
            >
              <div className="d-flex align-items-center justify-content-between mb-3">
                <h2 className="fs-6 text-uppercase fw-semibold mb-0" style={{ letterSpacing: "0.06em" }}>
                  System &amp; Notices
                </h2>
                <span className="badge rounded-pill bg-white text-primary fw-medium">
                  2 Updates
                </span>
              </div>

              <div className="d-flex flex-column gap-3 small">
                <a
                  href="#notice-1"
                  className="text-white text-decoration-none ps-3"
                  style={{ borderLeft: "2px solid rgba(255, 255, 255, 0.6)" }}
                >
                  <div className="fw-medium">
                    Scheduled settlement maintenance window
                  </div>
                  <div className="opacity-75" style={{ fontSize: "0.8rem" }}>
                    Sunday, 02:00 AM IST • Core Ledger
                  </div>
                </a>

                <a
                  href="#notice-2"
                  className="text-white text-decoration-none ps-3"
                  style={{ borderLeft: "2px solid rgba(255, 255, 255, 0.6)" }}
                >
                  <div className="fw-medium">
                    Updated intraday margin norms for index derivatives
                  </div>
                  <div className="opacity-75" style={{ fontSize: "0.8rem" }}>
                    Effective this week • Risk &amp; Margin
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;