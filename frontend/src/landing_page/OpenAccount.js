import React from 'react';

function OpenAccount() {
    return ( 
        <div className="container p-5 mb-5">
            <div className="row text-center">
                <h2 className="mt-5 mb-3 fs-3">Open a Zerodha account</h2> 
                <p className="text-muted" style={{fontSize: "1rem", marginBottom: "2rem"}}>Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.</p>
                <button className="p-2.5 btn btn-primary fs-5 mb-5" style={{width:"18%", margin: "0 auto", backgroundColor: "#387ed1"}}>Sign up for free</button>
            </div>
        </div>
    );
}

export default OpenAccount;