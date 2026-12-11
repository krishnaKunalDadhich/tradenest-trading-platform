import React, { useEffect } from "react";

const DASHBOARD_URL =
  process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3000";

const SignUp = () => {
  useEffect(() => {
    window.location.replace(`${DASHBOARD_URL}/signup`);
  }, []);

  return (
    <div style={{ padding: "80px 20px", textAlign: "center" }}>
      <h3>Redirecting to TradeNest Account Portal...</h3>
      <p style={{ marginTop: "12px", color: "#555" }}>
        Agar page automatically nahi khula, toh yahan click karein:{" "}
        <a href={`${DASHBOARD_URL}/signup`}>Sign Up</a> ya{" "}
        <a href={`${DASHBOARD_URL}/login`}>Login</a>
      </p>
    </div>
  );
};

export default SignUp;