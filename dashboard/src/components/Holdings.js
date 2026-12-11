import React, { useState, useEffect, useContext, useCallback } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";
import { VerticalGraph } from "./VerticalGraph";

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:3002";

const matchesCurrentUser = (record, currentUser) => {
  if (!currentUser) return true;

  const targetIds =
    typeof currentUser === "object"
      ? [currentUser._id, currentUser.id, currentUser.userId]
          .filter(Boolean)
          .map((v) => String(v))
      : [];

  const targetNames =
    typeof currentUser === "string"
      ? [currentUser.trim().toLowerCase()]
      : [currentUser.username, currentUser.name, currentUser.email]
          .filter(Boolean)
          .map((v) => String(v).trim().toLowerCase());

  const recordId = record?.userId || record?.user || record?.ownerId;
  if (recordId && targetIds.length > 0) {
    return targetIds.includes(String(recordId));
  }

  const recordName = String(
    record?.username || record?.userName || record?.ownerName || ""
  )
    .trim()
    .toLowerCase();
  if (recordName && targetNames.length > 0) {
    return targetNames.includes(recordName);
  }

  // If the backend already filtered by session/cookie and returned user-owned docs without userId
  return !recordId && !recordName;
};

const Holdings = ({ currentUser }) => {
  const [allHoldings, setAllHoldings] = useState([]);
  const { holdingsRefreshKey } = useContext(GeneralContext);

  const fetchHoldings = useCallback(() => {
    setAllHoldings([]);

    axios
      .get(`${API_BASE}/allHoldings`, { withCredentials: true })
      .then((res) => {
        const list = Array.isArray(res.data)
          ? res.data
          : Array.isArray(res.data?.holdings)
          ? res.data.holdings
          : Array.isArray(res.data?.data)
          ? res.data.data
          : [];

        const userHoldings = list.filter((stock) =>
          matchesCurrentUser(stock, currentUser)
        );

        setAllHoldings(userHoldings);
      })
      .catch((err) => {
        console.error("Failed to fetch holdings:", err);
        setAllHoldings([]);
      });
  }, [currentUser]);

  useEffect(() => {
    fetchHoldings();
  }, [fetchHoldings, holdingsRefreshKey]);

  const formatInr = (num) =>
    Number(num || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const totalInvestment = allHoldings.reduce((sum, stock) => {
    const qty = Number(stock.qty) || 0;
    const avg = Number(stock.avg) || 0;
    return sum + qty * avg;
  }, 0);

  const currentValue = allHoldings.reduce((sum, stock) => {
    const qty = Number(stock.qty) || 0;
    const price = Number(stock.price) || 0;
    return sum + qty * price;
  }, 0);

  const totalPnl = currentValue - totalInvestment;
  const pnlPercent =
    totalInvestment > 0 ? (totalPnl / totalInvestment) * 100 : 0;
  const isOverallProfit = totalPnl >= 0;

  const labels = allHoldings.map((stock) => stock.name);

  const data = {
    labels,
    datasets: [
      {
        label: "Stock Price",
        data: allHoldings.map((stock) => Number(stock.price) || 0),
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
    ],
  };

  return (
    <>
      <h3 className="title">Holdings ({allHoldings.length})</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. val</th>
              <th>P&amp;L</th>
              <th>Net chg.</th>
              <th>Day chg.</th>
            </tr>
          </thead>

          <tbody>
            {allHoldings.map((stock, index) => {
              const qty = Number(stock.qty) || 0;
              const avg = Number(stock.avg) || 0;
              const price = Number(stock.price) || 0;
              const curValue = price * qty;
              const pnl = curValue - avg * qty;
              const isProfit = pnl >= 0.0;
              const profClass = isProfit ? "profit" : "loss";
              const dayClass = stock.isLoss ? "loss" : "profit";

              return (
                <tr key={stock._id || stock.name || index}>
                  <td>{stock.name}</td>
                  <td>{qty}</td>
                  <td>{avg.toFixed(2)}</td>
                  <td>{price.toFixed(2)}</td>
                  <td>{curValue.toFixed(2)}</td>
                  <td className={profClass}>{pnl.toFixed(2)}</td>
                  <td className={profClass}>{stock.net}</td>
                  <td className={dayClass}>{stock.day}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="row">
        <div className="col">
          <h5>₹{formatInr(totalInvestment)}</h5>
          <p>Total investment</p>
        </div>
        <div className="col">
          <h5>₹{formatInr(currentValue)}</h5>
          <p>Current value</p>
        </div>
        <div className="col">
          <h5 className={isOverallProfit ? "profit" : "loss"}>
            {isOverallProfit ? "+" : ""}₹{formatInr(totalPnl)} (
            {isOverallProfit ? "+" : ""}
            {pnlPercent.toFixed(2)}%)
          </h5>
          <p>P&amp;L</p>
        </div>
      </div>

      <VerticalGraph data={data} />
    </>
  );
};

export default Holdings;