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

const Orders = ({ currentUser }) => {
  const [allOrders, setAllOrders] = useState([]);
  const [filterMode, setFilterMode] = useState("ALL");
  const [isLoading, setIsLoading] = useState(true);
  const { holdingsRefreshKey } = useContext(GeneralContext);

  const fetchOrders = useCallback(() => {
    setIsLoading(true);
    setAllOrders([]);

    axios
      .get(`${API_BASE}/allOrders`, { withCredentials: true })
      .then((res) => {
        const list = Array.isArray(res.data)
          ? res.data
          : Array.isArray(res.data?.orders)
          ? res.data.orders
          : Array.isArray(res.data?.data)
          ? res.data.data
          : [];

        const userOrders = list.filter((order) =>
          matchesCurrentUser(order, currentUser)
        );

        setAllOrders(userOrders);
      })
      .catch((err) => {
        console.error("Failed to fetch orders:", err);
        setAllOrders([]);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [currentUser]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders, holdingsRefreshKey]);

  const filteredOrders = allOrders.filter((order) => {
    if (filterMode === "ALL") return true;
    return String(order.mode || "").toUpperCase() === filterMode;
  });

  if (isLoading) {
    return (
      <div className="orders">
        <p>Loading orders...</p>
      </div>
    );
  }

  if (allOrders.length === 0) {
    return (
      <div className="orders">
        <div className="no-orders">
          <p>You haven&apos;t placed any orders today</p>

          <Link to="/" className="btn">
            Get started
          </Link>
        </div>
      </div>
    );
  }

  const filterOptions = ["ALL", "BUY", "SELL"];

  return (
    <div className="orders">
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
          Orders ({filteredOrders.length})
        </h3>

        <div style={{ display: "flex", gap: "8px" }}>
          {filterOptions.map((mode) => {
            const isActive = filterMode === mode;
            return (
              <button
                key={mode}
                type="button"
                className={isActive ? "btn btn-blue" : "btn btn-grey"}
                onClick={() => setFilterMode(mode)}
              >
                {mode}
              </button>
            );
          })}
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <p>No {filterMode} orders found.</p>
      ) : (
        <div className="order-table">
          <table>
            <thead>
              <tr>
                <th>Instrument</th>
                <th>Mode</th>
                <th>Qty.</th>
                <th>Price</th>
                <th>Total</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order, index) => {
                const qty = Number(order.qty) || 0;
                const price = Number(order.price) || 0;
                const total = qty * price;
                const isBuy = order.mode === "BUY";

                return (
                  <tr key={order._id || index}>
                    <td>{order.name}</td>
                    <td className={isBuy ? "profit" : "loss"}>{order.mode}</td>
                    <td>{qty}</td>
                    <td>{price.toFixed(2)}</td>
                    <td>{total.toFixed(2)}</td>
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

export default Orders;