import React from 'react';

function Education() {
    return ( 
        <div className="container p-3 mt-5">
            <div className="row">
                <div className="col-6">
                    <img className="p-5" src="media/images/education.svg" alt="education"  style={{ width: "100%" }}/>
                </div>
                <div className="col-6 mt-5">
                    <h1 className="mt-3 mb-4 fs-3">Free and open market education</h1>
                    <p>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                    <p className="pb-3"><a href="google.com" style={{textDecoration: "none"}}>Varsity <i className="fa-solid fa-long-arrow-right" style={{fontSize: "0.75rem"}}></i></a></p>
                    <p>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                    <p><a href="google.com" style={{textDecoration: "none"}}>TradingQ&A <i className="fa-solid fa-long-arrow-right" style={{fontSize: "0.75rem"}}></i></a></p>
                </div>
            </div>
        </div>
    );
}

export default Education;