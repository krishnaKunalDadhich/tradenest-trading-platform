import React from "react";

const DASHBOARD_URL =
  process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3000";

function OpenAccount() {
  return (
    <div className="container p-5">
      <div
        className="row text-center border rounded-3 p-5"
        style={{ backgroundColor: "#f8f9fa" }}
      >
        <h1 className="mt-5">Open a TradeNest Account</h1>
        <p className="mt-3">
          Modern platforms, Rs 0 investment, and flat Rs 20 intraday brokerage
          for modern investors
        </p>
        <a
          href={`${DASHBOARD_URL}/signup`}
          className="p-2 btn btn-primary fs-5 mb-5"
          style={{ width: "220px", margin: "0 auto" }}
        >
          Open an Account
        </a>
      </div>
    </div>
  );
}

export default OpenAccount;