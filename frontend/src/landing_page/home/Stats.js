import React from 'react';

function Stats() {
    return ( 
        <div className="container p-3 mt-5">
            <div className="row">
                <div className="col-5">
                    <h1 className="mb-5 fs-3">Trust with confidence</h1>
                    <h2 className="fs-5">Customer-first always</h2>
                    <p className="mb-4 text-muted">That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, 
                        making us India's largest broker; 
                        contributing to 15% of daily retail exchange volumes in India.</p>
                    <h2 className="fs-5">No spam or gimmicks</h2>
                    <p className="mb-4 text-muted">No gimmicks, spam, "gamification", or annoying push notifications. 
                        High quality apps that you use at your pace, the way you like. <a href="google.com" style={{ color: "#387ed1", textDecoration: "none"}}>Our philosophies.</a></p>
                    <h2 className="fs-5">The Zerodha universe</h2>
                    <p className="mb-4 text-muted">Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer 
                        you tailored services specific to your needs.</p>
                    <h2 className="fs-5">Do better with money</h2>
                    <p className="mb-4 text-muted">With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, 
                        but actively help you do better with your money.</p>
                </div>
                <div className="col-7">
                    <img className="p-5" src="media/images/ecosystem.png" alt="ecosystem"  style={{ width: "100%" }}/>
                    <div style={{textAlign: "center"}}>
                        <a href="google.com" style={{textDecoration: "none"}}>Explore our products <i className="fa-solid fa-long-arrow-right" style={{fontSize: "0.75rem"}}></i></a> &nbsp;&nbsp;&nbsp;&nbsp;
                        <a href="google.com" style={{textDecoration: "none"}}>Try Kite demo <i className="fa-solid fa-long-arrow-right" style={{fontSize: "0.75rem"}}></i></a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Stats;