import React from "react";

function Brokerage() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 text-center border-top">
        <div className="col-8 p-4">
          <a href="https://zerodha.com/brokerage-calculator#tab-equities" style={{ textDecoration: "none" }}>
            <h3 className="fs-5 mb-4" style={{color: "#387ed1"}}>Brokerage calculator</h3></a>
            <ul style={{textAlign:"left", fontSize:"14px", lineHeight:"1.8", color:"#555"}}>
              <li>
                Call & Trade and RMS auto-squareoff:Additional charges of ₹50 +
                GST per order.
              </li>
              <li>Digital contract notes will be sent via e-mail.</li>
              <li>
                Physical copies of contract notes, if required, shall be charged
                ₹20 per contract note. Courier charges apply.
              </li>
              <li>
                For NRI account (non-PIS), 0.5% or ₹100 per executed order for
                equity (whickever is lower).
              </li>
              <li>
                If the account is in debit balance, any order placed will be
                charged ₹40 per executed order instead of ₹20 per executed
                order.
              </li>
            </ul>
        </div>
        <div className="col-4 p-4">
          <a href="https://zerodha.com/brokerage-calculator#tab-equities" style={{ textDecoration: "none" }}>
            <h3 className="fs-5" style={{color: "#387ed1"}}>List of charges</h3>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Brokerage;
