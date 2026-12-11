import React from "react";
import { Route, Routes } from "react-router-dom";

import Apps from "./Apps";
import Funds from "./Funds";
import Holdings from "./Holdings";

import Orders from "./Orders";
import Positions from "./Positions";
import Summary from "./Summary";
import WatchList from "./WatchList";
import { GeneralContextProvider } from "./GeneralContext";

const Dashboard = ({ currentUser }) => {
  return (
    <div className="dashboard-container">
      <GeneralContextProvider>
        <WatchList currentUser={currentUser} />
      </GeneralContextProvider>
      <div className="content">
        <Routes>
          <Route exact path="/" element={<Summary user={currentUser} />} />
          <Route
            path="/orders"
            element={<Orders currentUser={currentUser} />}
          />
          <Route
            path="/holdings"
            element={<Holdings currentUser={currentUser} />}
          />
          <Route
            path="/positions"
            element={<Positions currentUser={currentUser} />}
          />
          <Route path="/funds" element={<Funds currentUser={currentUser} />} />
          <Route path="/apps" element={<Apps currentUser={currentUser} />} />
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;