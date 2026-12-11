import React, { useState } from "react";
import { Link } from "react-router-dom";

const appsList = [
  {
    id: "console",
    name: "Console",
    tag: "Analytics & Reports",
    description:
      "Track realized/unrealized P&L, tax statements, tradebook history, and portfolio reports.",
    route: "/holdings",
    cta: "View Holdings",
  },
  {
    id: "coin",
    name: "Coin",
    tag: "Mutual Funds & SIPs",
    description:
      "Explore direct mutual funds, index funds, and automated investment baskets.",
    route: "/funds",
    cta: "Check Funds",
  },
  {
    id: "kite-api",
    name: "Kite Connect",
    tag: "Market Data & Orders",
    description:
      "Live quote lookups via /stockQuote/:symbol and real-time order/holdings sync.",
    route: "/orders",
    cta: "View Orders",
  },
  {
    id: "positions-desk",
    name: "Positions Desk",
    tag: "Intraday & Margins",
    description:
      "Monitor open positions, margin utilization, and live trade execution.",
    route: "/positions",
    cta: "Open Positions",
  },
];

const Apps = () => {
  const [selectedApp, setSelectedApp] = useState(null);

  return (
    <section style={{ padding: "20px 24px", maxWidth: "1120px" }}>
      <div style={{ marginBottom: "18px" }}>
        <h3 className="title" style={{ margin: "0 0 6px" }}>
          Apps &amp; Tools
        </h3>
        <p style={{ margin: 0, fontSize: "13px", color: "#666" }}>
          Quick shortcuts to your portfolio, orders, positions, and margin modules.
        </p>
      </div>

      {selectedApp && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
            padding: "12px 16px",
            marginBottom: "18px",
            border: "1px solid #d9e6f7",
            backgroundColor: "#f5f9ff",
            borderRadius: "4px",
          }}
        >
          <span style={{ fontSize: "13px", color: "#222" }}>
            <strong>{selectedApp.name}</strong> ({selectedApp.tag}) —{" "}
            {selectedApp.description}
          </span>
          <button
            type="button"
            className="btn btn-grey"
            onClick={() => setSelectedApp(null)}
          >
            Dismiss
          </button>
        </div>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "18px",
        }}
      >
        {appsList.map((app) => (
          <div
            key={app.id}
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "14px",
              padding: "18px",
              border: "1px solid #e6e6e6",
              borderRadius: "4px",
              backgroundColor: "#fff",
            }}
          >
            <div>
              <span
                style={{
                  display: "inline-block",
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#387ed1",
                  marginBottom: "6px",
                }}
              >
                {app.tag}
              </span>
              <h4 style={{ margin: "0 0 8px", fontSize: "16px", color: "#222" }}>
                {app.name}
              </h4>
              <p
                style={{
                  margin: 0,
                  fontSize: "13px",
                  lineHeight: 1.5,
                  color: "#555",
                }}
              >
                {app.description}
              </p>
            </div>

            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <Link to={app.route} className="btn btn-blue">
                {app.cta}
              </Link>
              <button
                type="button"
                className="btn btn-grey"
                onClick={() => setSelectedApp(app)}
              >
                Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Apps;