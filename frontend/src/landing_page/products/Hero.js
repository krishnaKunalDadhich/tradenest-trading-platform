import React from "react";

function Hero() {
  return (
    <section className="container py-5 mt-3">
      <div className="text-center mx-auto" style={{ maxWidth: "560px" }}>
        <h1 className="fw-semibold fs-2 mb-2">Technology</h1>
        <p className="text-muted fs-5 fw-normal mb-3">
          Sleek, modern, and intuitive trading platforms built for clarity and
          speed.
        </p>
        <div
          className="mx-auto my-4"
          style={{
            width: "48px",
            height: "3px",
            backgroundColor: "#387ed1",
            borderRadius: "2px",
          }}
        />
      </div>
    </section>
  );
}

export default Hero;