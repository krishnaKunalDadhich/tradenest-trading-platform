import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";

const API_BASE = "http://localhost:3002";

const DEFAULT_SUMMARY = {
  marginAvailable: 3740,
  marginsUsed: 0,
  openingBalance: 3740,
  holdingsCount: 13,
  pnl: 1550,
  pnlPercent: 5.2,
  currentValue: 31430,
  investment: 29880,
};

const ZERO_SUMMARY = {
  marginAvailable: 0,
  marginsUsed: 0,
  openingBalance: 0,
  holdingsCount: 0,
  pnl: 0,
  pnlPercent: 0,
  currentValue: 0,
  investment: 0,
};

const Summary = ({ user }) => {
  const normalizedUser = useMemo(() => {
    if (typeof user === "string" && user !== "USERID") {
      return { name: user };
    }
    if (user && typeof user === "object") {
      return user;
    }
    return null;
  }, [user]);

  const rawName = useMemo(() => {
    return (
      normalizedUser?.name ||
      normalizedUser?.username ||
      localStorage.getItem("userName") ||
      ""
    );
  }, [normalizedUser]);

  const firstName = useMemo(() => {
    return rawName.trim() ? rawName.trim().split(/\s+/)[0] : "User";
  }, [rawName]);

  const isDefaultSeededUser = useMemo(() => {
    return rawName.toLowerCase().includes("krishna");
  }, [rawName]);

  const [summaryData, setSummaryData] = useState(
    isDefaultSeededUser ? DEFAULT_SUMMARY : ZERO_SUMMARY
  );

  useEffect(() => {
    const resolvedName = normalizedUser?.name || normalizedUser?.username;
    if (resolvedName) {
      localStorage.setItem("userName", resolvedName);
    }
  }, [normalizedUser]);

  useEffect(() => {
    let isMounted = true;
    const baseEmpty = isDefaultSeededUser ? DEFAULT_SUMMARY : ZERO_SUMMARY;
    setSummaryData(baseEmpty);

    axios
      .get(`${API_BASE}/allHoldings`, { withCredentials: true })
      .then(({ data }) => {
        if (!isMounted) return;

        const list = Array.isArray(data)
          ? data
          : Array.isArray(data?.holdings)
          ? data.holdings
          : [];

        const userHoldings = normalizedUser?._id
          ? list.filter(
              (item) =>
                item.userId && String(item.userId) === String(normalizedUser._id)
            )
          : [];

        if (userHoldings.length === 0) {
          setSummaryData(baseEmpty);
          return;
        }

        const investment = userHoldings.reduce(
          (acc, item) =>
            acc + (Number(item.avg) || 0) * (Number(item.qty) || 0),
          0
        );
        const currentValue = userHoldings.reduce(
          (acc, item) =>
            acc + (Number(item.price) || 0) * (Number(item.qty) || 0),
          0
        );
        const pnl = currentValue - investment;
        const pnlPercent = investment > 0 ? (pnl / investment) * 100 : 0;

        setSummaryData({
          marginAvailable: data?.marginAvailable ?? baseEmpty.marginAvailable,
          marginsUsed: data?.marginsUsed ?? 0,
          openingBalance: data?.openingBalance ?? baseEmpty.openingBalance,
          holdingsCount: userHoldings.length,
          investment,
          currentValue,
          pnl,
          pnlPercent,
        });
      })
      .catch(() => {
        if (!isMounted) return;
        setSummaryData(baseEmpty);
      });

    return () => {
      isMounted = false;
    };
  }, [normalizedUser, isDefaultSeededUser]);

  const formatK = (val) => {
    const num = Number(val) || 0;
    if (Math.abs(num) >= 1000) {
      return `${(num / 1000).toFixed(2)}k`;
    }
    return String(num);
  };

  return (
    <>
      <div className="username">
        <h6>Hi, {firstName}!</h6>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Equity</p>
        </span>

        <div className="data">
          <div className="first">
            <h3>{formatK(summaryData.marginAvailable)}</h3>
            <p>Margin available</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Margins used <span>{summaryData.marginsUsed}</span>{" "}
            </p>
            <p>
              Opening balance{" "}
              <span>{formatK(summaryData.openingBalance)}</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Holdings ({summaryData.holdingsCount})</p>
        </span>

        <div className="data">
          <div className="first">
            <h3 className={summaryData.pnl >= 0 ? "profit" : "loss"}>
              {formatK(summaryData.pnl)}{" "}
              <small>
                {summaryData.pnlPercent >= 0 ? "+" : ""}
                {Number(summaryData.pnlPercent || 0).toFixed(2)}%
              </small>{" "}
            </h3>
            <p>P&L</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Current Value <span>{formatK(summaryData.currentValue)}</span>{" "}
            </p>
            <p>
              Investment <span>{formatK(summaryData.investment)}</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>
    </>
  );
};

export default Summary;