import React from "react";

function Team() {
  return (
    <div className="container mb-5">
      <div className="row mt-5">
        <h1 className="fs-3 mt-5 text-center">People</h1>
      </div>

      <div
        className="row fs-6"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 mt-5 text-center">
          <img
            src="media/images/nithinKamath.jpg"
            alt="team"
            style={{ borderRadius: "100%", width: "50%" }}
          />
          <h5 className="mt-4">Nithin Kamath</h5>
          <h6>Founder, CEO</h6>
        </div>

        <div className="col-5 mt-5">
          <p className="mt-4">
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>Playing basketball is his zen.</p>
          <p>
            Connect on
            <a
              href="https://rainmatter.com/"
              style={{ textDecoration: "none" }}
            >
              &nbsp;Homepage
            </a>{" "}
            /
            <a
              href="https://tradingqna.com/u/nithin/summary"
              style={{ textDecoration: "none" }}
            >
              &nbsp;TradingQnA
            </a>{" "}
            /
            <a
              href="https://x.com/Nithin0dha"
              style={{ textDecoration: "none" }}
            >
              &nbsp;Twitter
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
