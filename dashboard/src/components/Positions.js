import React, { useState, useEffect, useContext, useCallback } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import GeneralContext from "./GeneralContext";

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

  return !recordId && !recordName;
};

const Positions = ({ currentUser }) => {
  const [allPositions, setAllPositions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSeeding, setIsSeeding] = useState(false);
  const { holdingsRefreshKey } = useContext(GeneralContext);

  const fetchPositions = useCallback(() => {
    setIsLoading(true);
    axios
      .get(`${API_BASE}/allPositions`, { withCredentials: true })
      .then((res) => {
        const list = Array.isArray(res.data)
          ? res.data
          : Array.isArray(res.data?.positions)
          ? res.data.positions
          : Array.isArray(res.data?.data)
          ? res.data.data
          : [];
        setAllPositions(
          list.filter((item) => matchesCurrentUser(item, currentUser))
        );
      })
      .catch((err) => {
        console.error("Error fetching positions:", err);
        setAllPositions([]);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [currentUser]);

  useEffect(() => {
    fetchPositions();
  }, [fetchPositions, holdingsRefreshKey]);

  const handleSeedPositions = async () => {
    setIsSeeding(true);
    try {
      await axios.get(`${API_BASE}/addPositions`, { withCredentials: true });
      fetchPositions();
    } catch (err) {
      console.error("Error seeding positions:", err);
    } finally {
      setIsSeeding(false);
    }
  };

  const totalPnl = allPositions.reduce((sum, stock) => {
    const qty = Number(stock.qty) || 0;
    const avg = Number(stock.avg) || 0;
    const price = Number(stock.price) || 0;
    return sum + (price * qty - avg * qty);
  }, 0);

  if (isLoading) {
    return (
      <div className="positions">
        <p>Loading positions...</p>
      </div>
    );
  }

  return (
    <div className="positions">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "12px",
          marginBottom: "14px",
        }}
      >
        <h3 className="title" style={{ margin: 0 }}>
          Positions ({allPositions.length})
        </h3>

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ fontSize: "13px", color: "#555" }}>
            Total P&amp;L:{" "}
            <strong className={totalPnl >= 0 ? "profit" : "loss"}>
              {totalPnl >= 0 ? "+" : ""}₹{totalPnl.toFixed(2)}
            </strong>
          </span>

          {allPositions.length === 0 && (
            <button
              type="button"
              className="btn btn-blue"
              onClick={handleSeedPositions}
              disabled={isSeeding}
            >
              {isSeeding ? "Adding..." : "Load Sample Positions"}
            </button>
          )}
        </div>
      </div>

      {allPositions.length === 0 ? (
        <p style={{ fontSize: "13px", color: "#666" }}>
          No open positions found. Click &ldquo;Load Sample Positions&rdquo; or
          place a trade from <Link to="/">Dashboard</Link>.
        </p>
      ) : (
        <div className="order-table">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Instrument</th>
                <th>Qty.</th>
                <th>Avg.</th>
                <th>LTP</th>
                <th>P&amp;L</th>
                <th>Chg.</th>
              </tr>
            </thead>

            <tbody>
              {allPositions.map((stock, index) => {
                const qty = Number(stock.qty) || 0;
                const avg = Number(stock.avg) || 0;
                const price = Number(stock.price) || 0;
                const curValue = price * qty;
                const pnl = curValue - avg * qty;
                const isProfit = pnl >= 0.0;
                const profClass = isProfit ? "profit" : "loss";
                const dayClass = stock.isLoss ? "loss" : "profit";

                return (
                  <tr key={stock._id || index}>
                    <td>{stock.product}</td>
                    <td>{stock.name}</td>
                    <td>{qty}</td>
                    <td>{avg.toFixed(2)}</td>
                    <td>{price.toFixed(2)}</td>
                    <td className={profClass}>{pnl.toFixed(2)}</td>
                    <td className={dayClass}>{stock.day}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Positions;