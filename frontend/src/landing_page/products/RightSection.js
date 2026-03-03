import React from "react";

function RightSection({
  imageURL,
  productName,
  productDescription,
  learnMore
}) {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-5 p-5 mt-5 text-muted">
          <h1 className="fs-3 mb-3 mt-4">{productName}</h1>
          <p>{productDescription}</p>
          <div className="mt-3">
            <a
              href={learnMore}
              style={{ textDecoration: "none" }}
            >
              Learn More{" "}
              <i
                className="fa-solid fa-long-arrow-right"
                style={{ fontSize: "0.75rem" }}
              ></i>
            </a>
          </div>
        </div>
        <div className="col-1"></div>
        <div className="col-6">
          <img src={imageURL} alt="lsimage" style={{ width: "100%" }} />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
