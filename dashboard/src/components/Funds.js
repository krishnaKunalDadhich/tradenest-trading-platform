import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Funds.css";

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:3002";

const Funds = ({ currentUser }) => {
  const [availableMargin, setAvailableMargin] = useState(0);
  const [openingBalance, setOpeningBalance] = useState(0);
  const [payin, setPayin] = useState(0);
  const [usedMargin, setUsedMargin] = useState(0);
  const [previousBalance, setPreviousBalance] = useState(0);

  const [actionType, setActionType] = useState(null); // "add" | "withdraw" | null
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState({ type: "", text: "" });
  const [commodityOpened, setCommodityOpened] = useState(false);

  const applyFundsPayload = useCallback((raw) => {
    const data = raw?.funds || raw?.data || raw;
    if (!data || typeof data !== "object") return;

    setAvailableMargin(Number(data.availableMargin ?? data.margin ?? 0) || 0);
    setOpeningBalance(Number(data.openingBalance ?? 0) || 0);
    setPayin(Number(data.payin ?? 0) || 0);
    setUsedMargin(Number(data.usedMargin ?? 0) || 0);
    setPreviousBalance(Number(data.previousBalance ?? 0) || 0);
  }, []);

  useEffect(() => {
    setAvailableMargin(0);
    setOpeningBalance(0);
    setPayin(0);
    setUsedMargin(0);
    setPreviousBalance(0);

    if (!currentUser) return;

    const params =
      typeof currentUser === "object"
        ? {
            userId: currentUser._id || currentUser.id,
            username: currentUser.username || currentUser.name,
          }
        : { username: currentUser };

    axios
      .get(`${API_BASE}/userFunds`, {
        params,
        withCredentials: true,
      })
      .then((res) => {
        applyFundsPayload(res.data);
      })
      .catch(() => {
        // Keep 0 if no funds record exists yet
      });
  }, [currentUser, applyFundsPayload]);

  const formatInr = (val) =>
    Number(val || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const handleSubmitAmount = async (e) => {
    e.preventDefault();
    const numericAmount = Number(amount);

    if (Number.isNaN(numericAmount) || numericAmount <= 0) {
      setMessage({
        type: "error",
        text: "Please enter a valid amount greater than 0.",
      });
      return;
    }

    if (actionType === "withdraw" && numericAmount > availableMargin) {
      setMessage({
        type: "error",
        text: `Insufficient margin. Available margin is ₹${formatInr(
          availableMargin
        )}.`,
      });
      return;
    }

    const nextAvailable =
      actionType === "add"
        ? Number((availableMargin + numericAmount).toFixed(2))
        : Number((availableMargin - numericAmount).toFixed(2));
    const nextPayin =
      actionType === "add"
        ? Number((payin + numericAmount).toFixed(2))
        : payin;
    const nextOpening =
      actionType === "withdraw"
        ? Math.max(0, Number((openingBalance - numericAmount).toFixed(2)))
        : openingBalance;

    setAvailableMargin(nextAvailable);
    setPayin(nextPayin);
    setOpeningBalance(nextOpening);

    try {
      const userId =
        typeof currentUser === "object"
          ? currentUser?._id || currentUser?.id
          : undefined;
      const username =
        typeof currentUser === "object"
          ? currentUser?.username || currentUser?.name
          : currentUser;

      await axios.post(
        `${API_BASE}/updateFunds`,
        {
          userId,
          username,
          type: actionType,
          amount: numericAmount,
          availableMargin: nextAvailable,
          openingBalance: nextOpening,
          payin: nextPayin,
          usedMargin,
          previousBalance,
        },
        { withCredentials: true }
      );
    } catch (err) {
      console.error("Failed to sync funds with backend:", err);
    }

    setMessage({
      type: "success",
      text:
        actionType === "add"
          ? `Added ₹${formatInr(numericAmount)} to available margin.`
          : `Withdrew ₹${formatInr(numericAmount)} successfully.`,
    });

    setAmount("");
    setActionType(null);
  };

  return (
    <>
      <div className="funds">
        <p>Instant, zero-cost fund transfers with UPI</p>
        <Link
          to="/funds"
          className="btn btn-green"
          onClick={(e) => {
            e.preventDefault();
            setActionType("add");
            setMessage({ type: "", text: "" });
          }}
        >
          Add funds
        </Link>
        <Link
          to="/funds"
          className="btn btn-blue"
          onClick={(e) => {
            e.preventDefault();
            setActionType("withdraw");
            setMessage({ type: "", text: "" });
          }}
        >
          Withdraw
        </Link>
      </div>

      {actionType && (
        <form
          onSubmit={handleSubmitAmount}
          style={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "10px",
            margin: "12px 0",
            padding: "12px 14px",
            border: "1px solid #e5e5e5",
            borderRadius: "4px",
            backgroundColor: "#fafafa",
          }}
        >
          <strong>
            {actionType === "add" ? "Add Funds (₹):" : "Withdraw Funds (₹):"}
          </strong>
          <input
            type="number"
            step="0.01"
            min="0.01"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={{
              padding: "6px 10px",
              border: "1px solid #ccc",
              borderRadius: "4px",
              width: "160px",
            }}
          />
          <button type="submit" className="btn btn-blue">
            Confirm
          </button>
          <button
            type="button"
            className="btn btn-grey"
            onClick={() => {
              setActionType(null);
              setAmount("");
            }}
          >
            Cancel
          </button>
        </form>
      )}

      {message.text && (
        <p
          className={message.type === "error" ? "loss" : "profit"}
          style={{ margin: "8px 0 14px", fontSize: "13px" }}
        >
          {message.text}
        </p>
      )}

      <div className="row">
        <div className="col">
          <span>
            <p>Equity</p>
          </span>

          <div className="table">
            <div className="data">
              <p>Available margin</p>
              <p className="imp colored">{formatInr(availableMargin)}</p>
            </div>
            <div className="data">
              <p>Used margin</p>
              <p className="imp">{formatInr(usedMargin)}</p>
            </div>
            <div className="data">
              <p>Available cash</p>
              <p className="imp">{formatInr(availableMargin)}</p>
            </div>
            <hr />
            <div className="data">
              <p>Opening Balance</p>
              <p>{formatInr(openingBalance)}</p>
            </div>
            <div className="data">
              <p>Previous Balance</p>
              <p>{formatInr(previousBalance)}</p>
            </div>
            <div className="data">
              <p>Payin</p>
              <p>{formatInr(payin)}</p>
            </div>
            <div className="data">
              <p>SPAN</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Delivery margin</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Exposure</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Options premium</p>
              <p>0.00</p>
            </div>
            <hr />
            <div className="data">
              <p>Collateral (Liquid funds)</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Collateral (Equity)</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Total Collateral</p>
              <p>0.00</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="commodity">
            <p>
              {commodityOpened
                ? "Commodity account request submitted."
                : "You don't have a commodity account"}
            </p>
            <Link
              to="/funds"
              className="btn btn-blue"
              onClick={(e) => {
                e.preventDefault();
                setCommodityOpened(true);
              }}
            >
              {commodityOpened ? "Account Requested" : "Open Account"}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Funds;