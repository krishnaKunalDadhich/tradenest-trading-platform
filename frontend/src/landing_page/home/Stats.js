import React from 'react';
function Stats() {
    return ( 
        <div className="container p-5">
            <div className="row p-5">
                <div className="col-6">
                    <h1 className="fs-2 mb-5">Trust with Confidence</h1>
                    <h2 className="fs-4">Customer-first always</h2>
                    <p className="text-muted">That's what we stand for. With over 50 lakh customers, we are the largest stock broker in India.</p>

                    <h2 className="fs-4">No spam or gimmicks</h2>
                    <p className="text-muted">We don't spam our customers with calls or emails. We don't use gimmicks to get you to trade more. We don't sell your data.</p>

                    <h2 className="fs-4">The Stock Universe</h2>
                    <p className="text-muted">Not just App, but a whole ecosystem. Our investment in 30+ fintech startups offers you tailored services specific to your needs.</p>

                    <h2 className="fs-4">Do better with money</h2>
                    <p className="text-muted">With initiatives with Nudge and kill switch, we don't facilitate transactions.</p>
                </div>
                <div className="col-6">
                    <img src="/media/images/ecosystem.png" alt="Ecosystem" style={{ width: '75%' }} />
                    <div className="text-center mt-3">
                        <a href="*" target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-3">Explore our Products</a>
                        <a href="*" target="_blank" rel="noopener noreferrer" className="btn btn-secondary mt-3 ms-3">Try Kite Demo</a>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Stats;