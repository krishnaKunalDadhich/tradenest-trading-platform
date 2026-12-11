import React from "react";

import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const Home = ({ currentUser = null }) => {
  return (
    <>
      <TopBar currentUser={currentUser} />
      <Dashboard currentUser={currentUser} />
    </>
  );
};

export default Home;