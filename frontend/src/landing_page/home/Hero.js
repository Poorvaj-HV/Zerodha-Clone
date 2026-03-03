import React from 'react';

function Hero() {
    return ( 
        <div className="container p-5 mb-5">
            <div className="row text-center">
                <img src='media/images/homeHero.png' alt='Hero' className="mb-5"/>
                <h2 className="mt-5">Invest in everything</h2> 
                <p style={{fontSize: "1.25rem", marginBottom: "2rem"}}>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
                <button className="p-2.5 btn btn-primary fs-5 mb-5" style={{width:"18%", margin: "0 auto", backgroundColor: "#387ed1"}}>Sign up for free</button>
            </div>
        </div>
    );
}

export default Hero;