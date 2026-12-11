import React from "react";

const partnerPlatforms = [
  {
    name: "Smallcase",
    subtitle: "Thematic investment platform",
    tag: "Baskets",
    description:
      "Invest in curated stock and ETF baskets built around ideas, sectors, and long-term themes.",
  },
  {
    name: "Streak",
    subtitle: "Algo & strategy platform",
    tag: "Automation",
    description:
      "Create, backtest, and deploy technical strategies and automated alerts without complex code.",
  },
  {
    name: "Sensibull",
    subtitle: "Options trading platform",
    tag: "Options",
    description:
      "Analyze option chains, payoff charts, and multi-leg strategies with clear risk visualisations.",
  },
];

function Universe() {
  return (
    <section
      className="container mb-5 pt-5 border-top"
      style={{ marginTop: "5.5rem" }}
    >
      <div className="text-center mx-auto mb-5" style={{ maxWidth: "580px" }}>
        <h2 className="fw-semibold fs-2 mb-2">The Universe</h2>
        <p className="text-muted mb-0">
          Extend your trading and investment experience even further with our
          partner platforms.
        </p>
      </div>

      <div className="row g-4">
        {partnerPlatforms.map((partner) => (
          <div className="col-12 col-md-4" key={partner.name}>
            <div
              className="card h-100 border rounded-3 bg-white"
              style={{
                borderColor: "#e5e7eb",
                transition: "border-color 0.2s ease, box-shadow 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#387ed1";
                e.currentTarget.style.boxShadow =
                  "0 6px 18px rgba(15, 23, 42, 0.05)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#e5e7eb";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div className="card-body p-4 d-flex flex-column text-start">
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <h3 className="h5 fw-semibold mb-0">{partner.name}</h3>
                  <span className="badge bg-light text-secondary border fw-normal">
                    {partner.tag}
                  </span>
                </div>

                <p className="small text-primary fw-medium mb-3">
                  {partner.subtitle}
                </p>

                <p className="small text-muted mb-4 flex-grow-1">
                  {partner.description}
                </p>

                <div className="pt-2 border-top d-flex align-items-center justify-content-between small">
                  <span className="text-primary fw-medium">Explore module</span>
                  <span className="text-primary">→</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Universe;