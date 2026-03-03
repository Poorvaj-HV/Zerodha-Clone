import React from 'react';

function Hero() {
    return ( 
        <div className="container border-bottom pb-5">
            <div className="row text-center mt-4">
                <h2 className="mt-5">Zerodha Products</h2>
                <h5 className="text-muted mt-3 mb-3">Sleek, modern, and intuitive trading platforms</h5>
                <p>Check out our <a href="google.com" style={{textDecoration: "none"}}>investment offerings <i className="fa-solid fa-long-arrow-right" style={{fontSize: "0.75rem"}}></i></a></p>
            </div>
        </div>
    );
}

export default Hero;