import React from "react";

function RightSection({
  imageURL,
  productName,
  productDescription,
  learnMore,
}) {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        <div className="col-md-6 p-5">
          <h1 className="fs-2 mb-3">{productName}</h1>
          <p className="mb-4">{productDescription}</p>
          <div>
            <a
              href={learnMore}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-primary btn-sm px-3"
            >
              Learn More
            </a>
          </div>
        </div>
        <div className="col-md-6">
          <img src={imageURL} alt={productName} className="img-fluid" />
        </div>
      </div>
    </div>
  );
}

export default RightSection;