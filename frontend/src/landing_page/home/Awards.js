import React from 'react';
function Awards() {
    return ( 
        <div className="container" >
            <div className="row">
                <div className="col-6 p-5">
                    <img src='/media/images/largestBroker.svg' alt="Largest Broker" />
                </div>
                <div className="col-6 p-5 mt-5">
                    <h1>Largest Broker in India</h1>
                    <p className="mb-5">With over 50 lakh customers, we are the largest stock broker in India.</p>
                    <div className="row">
                        <div className="col-6">
                            <ul>
                                <li>Future and Options Trading</li>
                                <li>Commodity Trading</li>
                                <li>Currency Derivatives</li>
                            </ul>
                        </div>
                        <div className="col-6">
                            <ul>
                                <li>Stock & IPOs</li>
                                <li>Direct mutual funds</li>
                                <li>Bounds and Govt. Securities</li>
                            </ul>
                        </div>
                        <img src="/media/images/pressLogos.png" alt="Press Logos" className="mt-5" style={{ width: '90%' }} />
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Awards;