import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5">
        <div className="row">
            <div className="col-6 p-5">
                <img src={imageURL} alt="lsimage" style={{width:"100%"}}/>
            </div>
            <div className="col-1"></div>
            <div className="col-5 p-5 mt-5 text-muted">
                <h1 className="fs-3 mb-3 mt-3">{productName}</h1>
                <p>{productDescription}</p>
                <div className="mt-3">
                    <a href={tryDemo} style={{textDecoration: "none"}}>Try Demo <i className="fa-solid fa-long-arrow-right" style={{fontSize: "0.75rem"}}></i></a>
                    <a href={learnMore} style={{marginLeft:"3rem", textDecoration: "none"}}>Learn More <i className="fa-solid fa-long-arrow-right" style={{fontSize: "0.75rem"}}></i></a>
                </div>
                <div className="mt-4">
                    <a href={googlePlay}>
                        <img src="media/images/googlePlayBadge.svg" alt="gplay"/>
                    </a>
                    <a href={appStore} style={{marginLeft:"3rem"}}>
                        <img src="media/images/appStoreBadge.svg" alt="astorebadge"/>
                    </a>
                </div>
            </div>
        </div>
    </div>
  );
}

export default LeftSection;
