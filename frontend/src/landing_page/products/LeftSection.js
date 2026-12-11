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
      <div className="row align-items-center">
        <div className="col-md-6">
          <img src={imageURL} alt={productName} className="img-fluid" />
        </div>
        <div className="col-md-6 p-5">
          <h1 className="fs-2 mb-3">{productName}</h1>
          <p className="mb-4">{productDescription}</p>
          <div>
            <a
              href={tryDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-primary btn-sm px-3"
            >
              Try Demo <i className="fas fa-arrow-right"></i>
            </a>
            <a
              href={learnMore}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-primary btn-sm px-3 ms-2"
            >
              Learn More <i className="fas fa-arrow-right"></i>
            </a>
          </div>
          <div className="mt-4">
            <a href={googlePlay} target="_blank" rel="noopener noreferrer">
              <img
                src="media/images/googlePlayBadge.svg"
                alt="Google Play"
                className="img-fluid"
              />
            </a>
            <a
              href={appStore}
              target="_blank"
              rel="noopener noreferrer"
              className="ms-4"
            >
              <img
                src="media/images/appStoreBadge.svg"
                alt="App Store"
                className="img-fluid"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;