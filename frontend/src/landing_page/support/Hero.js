import React from "react";

function Hero() {
  return (
    <section className="container-fluid" id="supportHero">
      <div className="pt-5" id="supportWrapper">
        <h3>Support Portal</h3>
        <a href="https://support.zerodha.com/" style={{ color: "#fff" }}>
          Track Tickets
        </a>
      </div>
      <div className="row p-5">
        <div className="col-6 p-5">
            <h1 className="fs-3">Search for an answer or browse help topics to create a ticket</h1>
            <input placeholder="Eg. how do I activate F&O segment?" className="form-control mt-4 p-3" />
            <br></br>
            <a href="https://support.zerodha.com/">Track account opening</a> &nbsp; &nbsp; &nbsp;
            <a href="https://support.zerodha.com/">Track segment activation</a> &nbsp; &nbsp; &nbsp;
            <a href="https://support.zerodha.com/">Intraday margins</a> &nbsp; &nbsp; &nbsp;
            <a href="https://support.zerodha.com/">Kite user manual</a>
        </div>
        <div className="col-6 p-5 ml-3">
            <h1 className="fs-3">Featured</h1>
            <ol>
                <li className="mb-2">
                    <a href="https://support.zerodha.com/">Current Takeovers and Delisting - January 2026</a>
                </li>
                <li>
                    <a href="https://support.zerodha.com/">Latest Intraday leverages - MIS & CO</a>
                </li>
            </ol>
        </div>
      </div>
    </section>
  );
}

export default Hero;
