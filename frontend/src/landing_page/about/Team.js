import React from 'react';

function Team() {
    return (
        <div className="container pb-5">
            <div className="row justify-content-center">
                <div className="col-lg-10">
                    <h2 className="fs-3 fw-semibold text-center mb-5">Builder</h2>
                </div>
            </div>

            <div className="row justify-content-center align-items-center gy-4">
                <div className="col-lg-4 text-center">
                    <img
                        src="./media/images/krishnaKunalDadhich.png"
                        alt="Krishna Kunal Dadhich"
                        className="rounded-circle mb-3 border"
                        style={{ width: '210px', height: '210px', objectFit: 'cover' }}
                    />
                    <h4 className="text-muted small mb-0">Krishna Kunal Dadhich</h4>
                </div>

                <div className="col-lg-6 text-muted" style={{ lineHeight: '1.8' }}>
                    <p>
                        Built by Krishna Kunal Dadhich as a hands-on full-stack engineering project to practice frontend architecture, REST APIs, database modeling, and clean UI design.
                    </p>
                    <p>
                        Created purely for skill development and learning—using dummy/simulated data rather than live trading or real-money brokerage operations.
                    </p>
                    <p>
                        Balancing software engineering and structured study keeps the workflow focused and steady.
                    </p>
                    <p className="mb-0">
                        Connect on{' '}
                        <a
                            href="https://krishnakunaldadhich.github.io/portfolio/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-decoration-none"
                        >
                            Portfolio
                        </a>{' '}
                        /{' '}
                        <a
                            href="https://github.com/krishnaKunalDadhich/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-decoration-none"
                        >
                            GitHub
                        </a>{' '}
                        /{' '}
                        <a
                            href="https://www.linkedin.com/in/krishnakunaldadhich/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-decoration-none"
                        >
                            LinkedIn
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Team;