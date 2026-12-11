import React, { useState, useEffect, useContext, useRef, useCallback } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:3002";

const SellActionWindow = ({ uid }) => {
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0.0);
  const [liveQuote, setLiveQuote] = useState(null);
  const [holdings, setHoldings] = useState([]);
  const [statusMessage, setStatusMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const generalContext = useContext(GeneralContext);
  const closeTimerRef = useRef(null);

  const fetchHoldings = useCallback(() => {
    axios
      .get(`${API_BASE}/allHoldings`, { withCredentials: true })
      .then((res) => {
        setHoldings(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => {
        console.error("Failed to fetch holdings for sell check:", err);
      });
  }, []);

  useEffect(() => {
    fetchHoldings();
  }, [fetchHoldings, generalContext.holdingsRefreshKey]);

  useEffect(() => {
    if (!uid) return;

    let isMounted = true;

    axios
      .get(`${API_BASE}/stockQuote/${encodeURIComponent(uid)}`, {
        withCredentials: true,
      })
      .then((res) => {
        if (!isMounted) return;
        const quotePrice = Number(res.data?.price);
        if (!Number.isNaN(quotePrice) && quotePrice > 0) {
          setLiveQuote(res.data);
          setStockPrice(quotePrice);
        }
      })
      .catch(() => {
        if (!isMounted) return;
        setLiveQuote(null);
      });

    return () => {
      isMounted = false;
    };
  }, [uid]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const matchedHolding = holdings.find((item) => item.name === uid);
  const availableQty = matchedHolding ? Number(matchedHolding.qty) || 0 : 0;

  const qtyNum = Number(stockQuantity);
  const priceNum = Number(stockPrice);
  const isAvailable =
    availableQty > 0 && !Number.isNaN(qtyNum) && qtyNum > 0 && qtyNum <= availableQty;

  const estimatedMargin =
    !Number.isNaN(qtyNum) && !Number.isNaN(priceNum) && qtyNum > 0 && priceNum > 0
      ? (qtyNum * priceNum).toFixed(2)
      : "0.00";

  const handleSellClick = async () => {
    if (!uid || Number.isNaN(qtyNum) || qtyNum <= 0) {
      setIsError(true);
      setStatusMessage("Please enter a valid quantity greater than 0.");
      return;
    }

    if (!isAvailable) {
      setIsError(true);
      setStatusMessage(
        availableQty > 0
          ? `Only ${availableQty} qty available to sell for ${uid}.`
          : `${uid} is not available in your holdings.`
      );
      return;
    }

    if (Number.isNaN(priceNum) || priceNum <= 0) {
      setIsError(true);
      setStatusMessage("Please enter a valid price greater than 0.");
      return;
    }

    setIsSubmitting(true);
    setStatusMessage("");
    setIsError(false);

    try {
      const res = await axios.post(
        `${API_BASE}/newOrder`,
        {
          name: uid,
          qty: qtyNum,
          price: priceNum,
          mode: "SELL",
        },
        { withCredentials: true }
      );

      console.log("Sell order saved:", res.data);
      setStatusMessage(
        `Order placed: SELL ${qtyNum} ${uid} @ ₹${priceNum.toFixed(2)}`
      );

      if (typeof generalContext.triggerHoldingsRefresh === "function") {
        generalContext.triggerHoldingsRefresh();
      }

      closeTimerRef.current = setTimeout(() => {
        generalContext.closeSellWindow();
      }, 1200);
    } catch (error) {
      console.error("Failed to place sell order:", error);
      setIsError(true);
      setStatusMessage(
        error.response?.data?.message ||
          "Sell order place nahi ho paaya. Backend aur MongoDB check karein."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancelClick = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
    generalContext.closeSellWindow();
  };

  return (
    <div className="container" id="sell-window" draggable="true">
      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              min="1"
              onChange={(e) => setStockQuantity(e.target.value)}
              value={stockQuantity}
            />
          </fieldset>
          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              step="0.05"
              min="0.05"
              onChange={(e) => setStockPrice(e.target.value)}
              value={stockPrice}
            />
          </fieldset>
        </div>

        <p
          style={{
            margin: "8px 0 0",
            fontSize: "12px",
            color: isAvailable ? "#2e7d32" : "#d9534f",
          }}
        >
          {availableQty > 0
            ? `Available in holdings: ${availableQty} qty`
            : `Not available in holdings (${uid})`}
        </p>

        {liveQuote && (
          <p style={{ margin: "4px 0 0", fontSize: "12px", color: "#555" }}>
            Live ({liveQuote.symbol}): ₹{Number(liveQuote.price).toFixed(2)} (
            {liveQuote.day})
          </p>
        )}
      </div>

      {statusMessage && (
        <p
          style={{
            margin: "6px 0 0",
            fontSize: "13px",
            color: isError ? "#d9534f" : "#2e7d32",
          }}
        >
          {statusMessage}
        </p>
      )}

      <div className="buttons">
        <span>Margin required ₹{estimatedMargin}</span>
        <div>
          <button
            type="button"
            className="btn btn-orange"
            onClick={handleSellClick}
            disabled={isSubmitting || !isAvailable}
          >
            {isSubmitting ? "Selling..." : "Sell"}
          </button>
          <button
            type="button"
            className="btn btn-grey"
            onClick={handleCancelClick}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default SellActionWindow;