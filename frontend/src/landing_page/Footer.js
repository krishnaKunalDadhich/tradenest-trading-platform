import React from 'react';

function Footer() {
    return (
        <footer className="border-top bg-light pt-5 pb-4 mt-5 text-muted">
            <div className="container">
                {/* Top Section: Project Brand + 4 Link Columns */}
                <div className="row gy-4">
                    <div className="col-lg-4 col-md-12">
                        <a href="/" className="text-decoration-none fw-bold text-primary fs-4 d-inline-block mb-2">
                            <img src="media/images/logo.png" alt="logo" width="30" height="30" className="d-inline-block align-text-top me-2" />
                            TRADENEST
                        </a>
                        <p className="small mb-2">
                            Built as a full-stack trading &amp; portfolio simulation project for skill &amp; engineering practice.
                        </p>
                        <p className="small mb-3">
                            &copy; 2026 TradeNest Project (Dummy / Demo UI). All rights reserved.
                        </p>

                        {/* Social & Developer Icons (Font Awesome Free) */}
                        <div className="d-flex gap-3 fs-5">
                            <a href="/github" className="text-secondary" aria-label="GitHub">
                                <i className="fa-brands fa-github" />
                            </a>
                            <a href="/linkedin" className="text-secondary" aria-label="LinkedIn">
                                <i className="fa-brands fa-linkedin" />
                            </a>
                            <a href="/x" className="text-secondary" aria-label="X">
                                <i className="fa-brands fa-x-twitter" />
                            </a>
                            <a href="/youtube" className="text-secondary" aria-label="YouTube">
                                <i className="fa-brands fa-youtube" />
                            </a>
                        </div>
                    </div>

                    <div className="col-lg-2 col-6">
                        <h6 className="fw-semibold text-dark mb-3">Account</h6>
                        <ul className="list-unstyled small d-flex flex-column gap-2">
                            <li><a href="/signup" className="text-decoration-none text-muted">Demo demat flow</a></li>
                            <li><a href="/portfolio" className="text-decoration-none text-muted">Holdings view</a></li>
                            <li><a href="/positions" className="text-decoration-none text-muted">Positions view</a></li>
                            <li><a href="/orders" className="text-decoration-none text-muted">Order book UI</a></li>
                            <li><a href="/funds" className="text-decoration-none text-muted">Simulated funds</a></li>
                            <li><a href="/profile" className="text-decoration-none text-muted">User settings</a></li>
                        </ul>
                    </div>

                    <div className="col-lg-2 col-6">
                        <h6 className="fw-semibold text-dark mb-3">Learning &amp; Docs</h6>
                        <ul className="list-unstyled small d-flex flex-column gap-2">
                            <li><a href="/architecture" className="text-decoration-none text-muted">System notes</a></li>
                            <li><a href="/api-docs" className="text-decoration-none text-muted">API endpoints</a></li>
                            <li><a href="/changelog" className="text-decoration-none text-muted">Build log</a></li>
                            <li><a href="/varsity" className="text-decoration-none text-muted">Market notes</a></li>
                            <li><a href="/faq" className="text-decoration-none text-muted">Sample FAQ</a></li>
                        </ul>
                    </div>

                    <div className="col-lg-2 col-6">
                        <h6 className="fw-semibold text-dark mb-3">Project</h6>
                        <ul className="list-unstyled small d-flex flex-column gap-2">
                            <li><a href="/about" className="text-decoration-none text-muted">About project</a></li>
                            <li><a href="/tech-stack" className="text-decoration-none text-muted">Tech stack</a></li>
                            <li><a href="/roadmap" className="text-decoration-none text-muted">Feature roadmap</a></li>
                            <li><a href="/contact" className="text-decoration-none text-muted">Developer contact</a></li>
                        </ul>
                    </div>

                    <div className="col-lg-2 col-6">
                        <h6 className="fw-semibold text-dark mb-3">Quick links</h6>
                        <ul className="list-unstyled small d-flex flex-column gap-2">
                            <li><a href="/pricing" className="text-decoration-none text-muted">Sample pricing</a></li>
                            <li><a href="/calculators" className="text-decoration-none text-muted">Brokerage calc</a></li>
                            <li><a href="/watchlist" className="text-decoration-none text-muted">Sample watchlist</a></li>
                            <li><a href="/status" className="text-decoration-none text-muted">Mock market status</a></li>
                        </ul>
                    </div>
                </div>

                {/* Dummy Simulation Notice */}
                <div className="mt-5 pt-3 border-top" style={{ fontSize: '0.75rem', lineHeight: '1.6' }}>
                    <p className="mb-1">
                        <strong>Project Note:</strong> TradeNest is a dummy educational &amp; engineering prototype created to practice full-stack architecture, UI components, and state/API workflows. All prices, balances, orders, and regulatory labels shown on this site are simulated/placeholder data and do not represent real financial advice or live exchange execution.
                    </p>
                    <p className="mb-0">
                        Dummy Reference ID: <code>TN-DEMO-0001</code> &bull; Sample Support: <code>demo-support@tradenest-project.local</code>
                    </p>
                </div>

                {/* Bottom Bar */}
                <div className="d-flex flex-wrap justify-content-center gap-4 mt-4 pt-2 small">
                    <a href="/demo-terms" className="text-decoration-none text-muted">Demo Terms</a>
                    <a href="/demo-privacy" className="text-decoration-none text-muted">Privacy Note</a>
                    <a href="/disclaimer" className="text-decoration-none text-muted">Simulation Disclaimer</a>
                    <a href="/credits" className="text-decoration-none text-muted">Project Credits</a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;