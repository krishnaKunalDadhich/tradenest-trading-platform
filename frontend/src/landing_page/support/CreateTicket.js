import React from "react";

const supportCategories = [
  {
    title: "Onboarding & KYC",
    links: [
      "Individual & resident account setup",
      "PAN, Aadhaar & e-Sign verification",
      "Bank account linking & penny-drop checks",
      "Nominee addition & profile updates",
    ],
  },
  {
    title: "Security & Access",
    links: [
      "Password & TOTP two-factor reset",
      "Managing active login sessions",
      "Updating registered email & mobile",
      "Account freeze & security alerts",
    ],
  },
  {
    title: "Trading & Order Execution",
    links: [
      "Market, limit, SL & SL-M order types",
      "Intraday vs delivery margin calculation",
      "GTT triggers & basket order rules",
      "Order rejection codes & troubleshooting",
    ],
  },
  {
    title: "Funds & Settlements",
    links: [
      "Instant UPI & net-banking deposits",
      "Withdrawal timelines & payout status",
      "Pledging holdings for collateral margin",
      "Understanding ledger & statement entries",
    ],
  },
  {
    title: "Console & Tax Reports",
    links: [
      "Portfolio P&L and holdings breakdown",
      "Downloading annual tax-ready statements",
      "Contract notes & tradebook exports",
      "Corporate actions, dividends & splits",
    ],
  },
  {
    title: "Coin & Mutual Funds",
    links: [
      "Starting, pausing, or modifying SIPs",
      "Direct mutual fund order cut-off timings",
      "Redemption cycles & NAV allocation",
      "Tracking ELSS lock-in periods",
    ],
  },
];

function CreateTicket() {
  return (
    <section className="container my-5 py-3">
      <div className="mb-4">
        <h2 className="fs-4 fw-semibold mb-1">Browse by Topic</h2>
        <p className="text-muted small mb-0">
          Select a module below to find step-by-step documentation or raise a
          targeted request.
        </p>
      </div>

      <div className="row g-4">
        {supportCategories.map((category) => (
          <div className="col-12 col-md-6 col-lg-4" key={category.title}>
            <div className="border rounded-3 p-4 h-100 bg-white">
              <h3 className="fs-5 fw-semibold mb-3">{category.title}</h3>
              <ul className="list-unstyled mb-0 small lh-lg">
                {category.links.map((linkText) => (
                  <li key={linkText} className="mb-1">
                    <a
                      href={`#${linkText.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                      className="text-decoration-none"
                      style={{ color: "#387ed1" }}
                    >
                      {linkText}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CreateTicket;