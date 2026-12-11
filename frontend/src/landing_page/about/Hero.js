import React from 'react';

function Hero() {
    return (
        <div className="container py-5">
            {/* Centered Top Heading */}
            <div className="row justify-content-center text-center mb-5">
                <div className="col-lg-10">
                    <h1 className="fs-2 fw-semibold">
                        We built TradeNest to explore modern trading &amp; portfolio engineering.
                        <br />
                        Now, we are refining it with full-stack practice and clean UI.
                    </h1>
                </div>
            </div>

            <hr className="my-5 text-muted" />

            {/* Two-Column Story */}
            <div className="row justify-content-center gy-4 text-muted" style={{ lineHeight: '1.8' }}>
                <div className="col-lg-5">
                    <p>
                        We started this dummy trading &amp; investment simulation project with the goal of understanding how modern retail trading interfaces, portfolio views, and order workflows are structured. We named it <strong>TradeNest</strong>—a combination of <em>Trade</em> and <em>Nest</em>.
                    </p>
                    <p>
                        Today, mock pricing models, reusable React components, and structured backend/API practice help demonstrate how full-stack web apps fit together.
                    </p>
                    <p>
                        Simulated holdings, watchlists, and sample flows let us test UI states and layouts safely without real capital or live market execution.
                    </p>
                </div>

                <div className="col-lg-5">
                    <p>
                        Alongside core screens, this project is used to practice responsive layouts, modular component design, and clean developer documentation.
                    </p>
                    <p>
                        Check out our{' '}
                        <a href="/build-log" className="text-decoration-none">
                            build notes
                        </a>{' '}
                        or explore the{' '}
                        <a href="/tech-stack" className="text-decoration-none">
                            tech stack
                        </a>{' '}
                        and{' '}
                        <a href="/roadmap" className="text-decoration-none">
                            feature roadmap
                        </a>{' '}
                        as new parts are added.
                    </p>
                    <p className="mb-0">
                        And yet, there is always something new to improve every day as part of continuous engineering practice.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Hero;