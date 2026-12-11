import React from 'react';
function Education() {
    return ( 
        <div className="container">
            <div className="row p-5 align-items-center">
                <div className="col-6">
                    <img src='/media/images/education.svg' alt="Education" style={{ width: '70%' }} />
                </div>
                <div className="col-6">
                    <div>
                        <h1 className="fs-2 mb-3">Free and Open Market Education</h1>
                        <p className="mb-2">Varsity, the largest stock market education book in the world covering everything from basic concepts to advanced strategies.</p>
                        <a href="*" target="_blank" rel="noopener noreferrer" className="btn btn-outline-primary btn-sm px-3">Varsity</a>
                        <p className="mt-4 mb-2">TradingQ&A, the most active community of investors in India</p>
                        <a href="*" target="_blank" rel="noopener noreferrer" className="btn btn-outline-primary btn-sm px-3">TradingQ&A</a>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Education;