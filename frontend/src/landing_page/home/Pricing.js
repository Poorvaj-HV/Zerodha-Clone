import React from 'react';

function Pricing() {
    return ( 
        <div className="container mt-5">
            <div className="row">
                <div className="col-6">
                    <h1 className="mt-3 mb-4 fs-3">Unbeatable pricing</h1>
                    <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                    <p><a href="google.com" style={{textDecoration: "none"}}>See pricing <i className="fa-solid fa-long-arrow-right" style={{fontSize: "0.75rem"}}></i></a></p>
                </div>
                <div className="col-6 mt-3">
                    <div className="row text-center">
                        <div className="col">
                            <img src="media/images/pricing-eq.svg" alt="pricing" style={{width:"70%"}}/>
                            <p style={{fontSize: "0.8rem"}}> Free account opening</p>
                        </div>
                        <div className="col">
                            <img src="media/images/pricing-eq1.svg" alt="pricing" style={{width:"70%"}}/>
                            <p style={{fontSize: "0.8rem"}}> Free equity delivery and direct mutual funds</p>
                        </div>
                        <div className="col">
                            <img src="media/images/pricing-eq2.svg" alt="pricing" style={{width:"70%"}}/>
                            <p style={{fontSize: "0.8rem"}}> Intraday and F&O</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Pricing;