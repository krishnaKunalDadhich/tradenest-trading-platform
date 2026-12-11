import React from 'react';
function Pricing() {
    return ( 
        <div className="container p-5">
            <div className="row p-5 align-items-center">
                <div className="col-6 pe-4" style={{ borderRight: '1px solid #dee2e6' }}>
                    <h1 className="mb-3 fs-2">Unbeatable Pricing</h1>
                    <p className="text-muted mb-0">
                        We offer the lowest brokerage in India. ₹20 or 0.03% (whichever is lower) per executed order for intraday and F&amp;O trades across all segments.
                    </p>
                    <a href="*" target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-3">
                        See pricing details
                    </a>
                </div>

                <div className="col-6 ps-4">
                    <div className="row text-center g-2">
                        <div className="col p-3 border" style={{ borderRadius: '10px' }}>
                            <h1>Rs 0</h1>
                            <p className="mb-0">Free equity delivery</p>
                        </div>
                        <div className="col p-3 border" style={{ borderRadius: '10px' }}>
                            <h1>Rs 20</h1>
                            <p className="mb-0">Flat fee per order</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
     );
}
export default Pricing;