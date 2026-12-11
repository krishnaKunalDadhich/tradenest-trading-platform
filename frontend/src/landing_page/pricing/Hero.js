import React from "react";

function Hero() {
  return (
    <div className="container">
      {/* Top Heading Section */}
      <div className="row py-5 mt-4 border-bottom text-center">
        <div className="col-12">
          <h1 className="fw-semibold fs-2 mb-2">Pricing</h1>
          <p className="text-muted fs-5 fw-normal mb-0">
            Transparent and competitive pricing for all your trading needs.
          </p>
        </div>
      </div>

      {/* 3 Pricing Columns in One Row */}
      <div className="row py-5 text-center g-4">
        <div className="col-12 col-md-4 px-4">
          <img
            src="media/images/pricingEquity.svg"
            alt="Free Equity Delivery"
            className="img-fluid mb-3"
            style={{ maxWidth: "220px" }}
          />
          <h3 className="fs-4 fw-semibold mb-2">Free Equity Delivery</h3>
          <p className="text-muted small">
            All equity delivery investments (NSE, BSE), are absolutely free — ₹
            0 brokerage.
          </p>
        </div>

        <div className="col-12 col-md-4 px-4">
          <img
            src="media/images/intradayTrades.svg"
            alt="Intraday and F&O Trades"
            className="img-fluid mb-3"
            style={{ maxWidth: "220px" }}
          />
          <h3 className="fs-4 fw-semibold mb-2">Intraday and F&amp;O Trades</h3>
          <p className="text-muted small">
            Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades. Flat
            ₹20 on all option trades.
          </p>
        </div>

        <div className="col-12 col-md-4 px-4">
          <img
            src="media/images/pricingEquity.svg"
            alt="Free Direct MF"
            className="img-fluid mb-3"
            style={{ maxWidth: "220px" }}
          />
          <h3 className="fs-4 fw-semibold mb-2">Free Direct MF</h3>
          <p className="text-muted small">
            All direct mutual fund investments are absolutely free — ₹ 0
            commissions &amp; DP charges.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;