import React from "react";

function Universe() {
  return (
    <div className="container mt-5 text-center">
      <div className="row">
        <h1 className="fs-3 mb-3 mt-4">The Zerodha Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="col-4 p-5 mt-5">
          <img
            style={{ width: "60%" }}
            src="media/images/zerodhaFundhouse.png"
            alt="zfhouse"
          />
          <p
            className="text-small text-muted mt-3"
            style={{ fontSize: "0.875rem" }}
          >
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>
        <div className="col-4 p-5 mt-5">
          <img
            style={{ width: "50%" }}
            src="media/images/sensibullLogo.svg"
            alt="sbLogo"
          />
          <p
            className="text-small text-muted mt-3"
            style={{ fontSize: "0.875rem" }}
          >
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>
        <div className="col-4 p-5 mt-5">
          <img
            style={{ width: "40%" }}
            src="media/images/tijori.svg"
            alt="tijori"
          />
          <p
            className="text-small text-muted mt-3"
            style={{ fontSize: "0.875rem" }}
          >
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>
        <div className="col-4 p-5 ">
          <img
            style={{ width: "50%" }}
            src="media/images/streakLogo.png"
            alt="streak"
          />
          <p
            className="text-small text-muted mt-3"
            style={{ fontSize: "0.875rem" }}
          >
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>
        <div className="col-4 p-5 ">
          <img
            style={{ width: "60%" }}
            src="media/images/smallcaseLogo.png"
            alt="lsimage"
          />
          <p
            className="text-small text-muted mt-3"
            style={{ fontSize: "0.875rem" }}
          >
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>
        <div className="col-4 p-5 ">
          <img
            style={{ width: "40%" }}
            src="media/images/dittoLogo.png"
            alt="ditto"
          />
          <p
            className="text-small text-muted mt-3"
            style={{ fontSize: "0.875rem" }}
          >
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>
        <button
          className="p-2.5 btn btn-primary fs-5 mb-5"
          style={{ width: "18%", margin: "0 auto", backgroundColor: "#387ed1" }}
        >
          Sign up for free
        </button>
      </div>
    </div>
  );
}

export default Universe;
