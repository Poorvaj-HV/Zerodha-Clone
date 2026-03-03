import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 border-bottom text-center">
        <h2>Charges</h2>
        <h3 className="mt-3 mb-5 text-muted">List of all charges and taxes</h3>
      </div>
      <div className="row p-5 mt-5">
        <div className="col-4 text-center">
          <img src="media/images/pricingEquity.svg" alt="charges" style={{width:"80%"}} />
          <h2 className="fs-3">Free equity delivery</h2>
          <p className="text-muted mt-3 p-2">
            All equity delivery investments (NSE, BSE), are absolutely free — ₹
            0 brokerage.
          </p>
        </div>
        <div className="col-4 text-center">
          <img src="media/images/pricing-eq2.svg" alt="charges" style={{width:"80%"}} />
          <h2 className="fs-3">Intraday and F&O trades</h2>
          <p className="text-muted mt-3 p-2">
            Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades. Flat
            ₹20 on all option trades.
          </p>
        </div>
        <div className="col-4 text-center">
          <img src="media/images/pricingEquity.svg" alt="charges" style={{width:"80%"}} />
          <h2 className="fs-3">Free direct MF</h2>
          <p className="text-muted mt-3 p-2">
            All direct mutual fund investments are absolutely free — ₹ 0
            commissions & DP charges.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
