import React from "react";

function Brokerage() {
  return (
    <div className="container border-top py-5 my-4">
      <div className="row g-4">
        <div className="col-12 col-md-8">
          <div className="text-center text-md-start mb-4">
            <a
              href="#brokerage-calculator"
              className="text-decoration-none fs-5 fw-medium"
              style={{ color: "#387ed1" }}
            >
              Brokerage calculator
            </a>
          </div>

          <ul className="text-muted small lh-lg ps-3 mb-0">
            <li>
              Call &amp; Trade and RMS auto-squareoff: Additional charges of ₹50 +
              GST per order.
            </li>
            <li>Digital contract notes will be sent via e-mail.</li>
            <li>
              Physical copies of contract notes, if required, shall be charged
              ₹20 per contract note. Courier charges apply.
            </li>
            <li>
              For NRI account (non-PIS), 0.5% or ₹100 per executed order for
              equity (whichever is lower).
            </li>
            <li>
              For NRI account (PIS), 0.5% or ₹200 per executed order for equity
              (whichever is lower).
            </li>
            <li>
              If the account is in debit balance, any order placed will be
              charged ₹40 per executed order instead of ₹20 per executed order.
            </li>
          </ul>
        </div>

        <div className="col-12 col-md-4 text-center text-md-start">
          <div className="mb-4">
            <a
              href="#list-of-charges"
              className="text-decoration-none fs-5 fw-medium"
              style={{ color: "#387ed1" }}
            >
              List of charges
            </a>
          </div>

          <div className="border rounded-3 p-3 bg-light">
            <p className="small fw-semibold mb-1">Simulated Schedule</p>
            <p className="small text-muted mb-0">
              All statutory taxes (STT, exchange transaction charges, GST, and
              SEBI turnover fees) are shown for TradeNest demo purposes only.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Brokerage;