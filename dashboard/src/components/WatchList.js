import React, { useState, useEffect, useContext, useMemo } from "react";
import axios from "axios";

import GeneralContext from "./GeneralContext";

import { Tooltip, Grow } from "@mui/material";

import {
  BarChartOutlined,
  KeyboardArrowDown,
  KeyboardArrowUp,
  MoreHoriz,
  Search,
} from "@mui/icons-material";

import { watchlist } from "../data/data";
import { DoughnutChart } from "./DoughnoutChart";
import "./WatchList.css";

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:3002";

const COMMON_TICKER_MAP = {
  nvidia: "NVDA",
  nvedia: "NVDA",
  nvda: "NVDA",
  google: "GOOGL",
  goggle: "GOOGL",
  alphabet: "GOOGL",
  apple: "AAPL",
  microsoft: "MSFT",
  amazon: "AMZN",
  tesla: "TSLA",
  meta: "META",
  facebook: "META",
  netflix: "NFLX",
  amd: "AMD",
  intel: "INTC",
  tata: "TATAMOTORS.NS",
  tatamotors: "TATAMOTORS.NS",
  zomato: "ZOMATO.NS",
  paytm: "PAYTM.NS",
  hdfc: "HDFCBANK.NS",
  hdfcbank: "HDFCBANK.NS",
  icici: "ICICIBANK.NS",
  sbi: "SBIN.NS",
  adani: "ADANIENT.NS",
};

const WatchList = () => {
  const [liveWatchlist, setLiveWatchlist] = useState(watchlist);
  const [searchQuery, setSearchQuery] = useState("");
  const [trendFilter, setTrendFilter] = useState("ALL"); // "ALL" | "GAINERS" | "LOSERS"
  const [externalQuote, setExternalQuote] = useState(null);
  const [externalError, setExternalError] = useState("");
  const [isSearchingExternal, setIsSearchingExternal] = useState(false);
  const [selectedAnalyticsStock, setSelectedAnalyticsStock] = useState(null);
  const [moreMenuStock, setMoreMenuStock] = useState(null);

  const generalContext = useContext(GeneralContext);

  // Sync default watchlist stocks with live backend quotes
  useEffect(() => {
    let isMounted = true;

    Promise.all(
      watchlist.map(async (item) => {
        try {
          const res = await axios.get(
            `${API_BASE}/stockQuote/${encodeURIComponent(item.name)}`,
            { withCredentials: true }
          );
          const payload = res.data?.quote || res.data?.data || res.data;
          if (payload && payload.price !== undefined && payload.price !== null) {
            const rawPercent = String(payload.percent || payload.day || item.percent);
            const numericChange = parseFloat(rawPercent.replace("%", ""));
            return {
              ...item,
              price: Number(payload.price),
              percent: rawPercent.includes("%") ? rawPercent : `${rawPercent}%`,
              isDown:
                typeof payload.isDown === "boolean"
                  ? payload.isDown
                  : typeof payload.isLoss === "boolean"
                  ? payload.isLoss
                  : !Number.isNaN(numericChange) && numericChange < 0,
            };
          }
        } catch {
          // Fallback to static watchlist item if quote fetch fails
        }
        return item;
      })
    ).then((updatedList) => {
      if (isMounted) {
        setLiveWatchlist(updatedList);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const resolvedSymbol =
    COMMON_TICKER_MAP[normalizedQuery] || searchQuery.trim().toUpperCase();

  const filteredWatchlist = liveWatchlist.filter((stock) => {
    if (trendFilter === "GAINERS" && stock.isDown) return false;
    if (trendFilter === "LOSERS" && !stock.isDown) return false;

    if (!normalizedQuery) return true;
    const nameMatch = String(stock.name || "")
      .toLowerCase()
      .includes(normalizedQuery);
    const priceMatch = String(stock.price ?? "")
      .toLowerCase()
      .includes(normalizedQuery);
    const percentMatch = String(stock.percent ?? "")
      .toLowerCase()
      .includes(normalizedQuery);

    return nameMatch || priceMatch || percentMatch;
  });

  useEffect(() => {
    if (
      !normalizedQuery ||
      filteredWatchlist.length > 0 ||
      resolvedSymbol.length < 2
    ) {
      setExternalQuote(null);
      setExternalError("");
      setIsSearchingExternal(false);
      return;
    }

    let isCancelled = false;
    setIsSearchingExternal(true);
    setExternalError("");

    const timer = setTimeout(() => {
      axios
        .get(
          `${API_BASE}/stockQuote/${encodeURIComponent(resolvedSymbol)}`,
          { withCredentials: true }
        )
        .then((res) => {
          if (isCancelled) return;
          const payload = res.data?.quote || res.data?.data || res.data;

          if (payload && payload.price !== undefined && payload.price !== null) {
            const rawPercent = String(payload.percent || payload.day || "0.00%");
            const numericChange = parseFloat(rawPercent.replace("%", ""));
            setExternalQuote({
              name: payload.name || payload.symbol || resolvedSymbol,
              price: Number(payload.price),
              percent: rawPercent.includes("%") ? rawPercent : `${rawPercent}%`,
              isDown:
                typeof payload.isDown === "boolean"
                  ? payload.isDown
                  : typeof payload.isLoss === "boolean"
                  ? payload.isLoss
                  : !Number.isNaN(numericChange) && numericChange < 0,
            });
            setExternalError("");
          } else {
            setExternalQuote(null);
            setExternalError("Quote data empty from server");
          }
        })
        .catch((err) => {
          if (isCancelled) return;
          console.error("External quote error:", err);
          setExternalQuote(null);
          setExternalError(
            err.response?.data?.error ||
              err.response?.data?.message ||
              "Live quote unavailable (check backend /stockQuote API)"
          );
        })
        .finally(() => {
          if (!isCancelled) {
            setIsSearchingExternal(false);
          }
        });
    }, 450);

    return () => {
      isCancelled = true;
      clearTimeout(timer);
    };
  }, [normalizedQuery, filteredWatchlist.length, resolvedSymbol]);

  const data = useMemo(
    () => ({
      labels: liveWatchlist.map((stock) => stock.name),
      datasets: [
        {
          label: "Price",
          data: liveWatchlist.map((stock) => stock.price),
          backgroundColor: [
            "rgba(255, 99, 132, 0.5)",
            "rgba(54, 162, 235, 0.5)",
            "rgba(255, 206, 86, 0.5)",
            "rgba(75, 192, 192, 0.5)",
            "rgba(153, 102, 255, 0.5)",
            "rgba(255, 159, 64, 0.5)",
          ],
          borderColor: [
            "rgba(255, 99, 132, 1)",
            "rgba(54, 162, 235, 1)",
            "rgba(255, 206, 86, 1)",
            "rgba(75, 192, 192, 1)",
            "rgba(153, 102, 255, 1)",
            "rgba(255, 159, 64, 1)",
          ],
          borderWidth: 1,
        },
      ],
    }),
    [liveWatchlist]
  );

  return (
    <div className="watchlist-container">
      <div className="watchlist-search-shell">
        <div className="watchlist-search-left">
          <Search className="watchlist-search-icon" />
          <input
            type="text"
            name="search"
            id="search"
            placeholder="Search eg:infy, tcs, nvidia, google"
            className="watchlist-search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setSearchQuery("");
              }
            }}
          />

          {searchQuery && (
            <button
              type="button"
              aria-label="Clear search"
              className="watchlist-clear-btn"
              onClick={() => setSearchQuery("")}
            >
              ×
            </button>
          )}
        </div>

        <span className="watchlist-count-pill">
          {filteredWatchlist.length} / 50
        </span>
      </div>

      <div className="watchlist-filter-chips">
        {[
          { key: "ALL", label: "All" },
          { key: "GAINERS", label: "Gainers" },
          { key: "LOSERS", label: "Losers" },
        ].map((chip) => (
          <button
            key={chip.key}
            type="button"
            onClick={() => setTrendFilter(chip.key)}
            className={`watchlist-chip ${
              trendFilter === chip.key ? "watchlist-chip--active" : ""
            }`}
          >
            {chip.label}
          </button>
        ))}
      </div>

      <ul className="list">
        {filteredWatchlist.length > 0 ? (
          filteredWatchlist.map((stock, index) => {
            return (
              <WatchListItem
                stock={stock}
                key={stock.name || index}
                onOpenAnalytics={(item) => setSelectedAnalyticsStock(item)}
                isMoreOpen={moreMenuStock === stock.name}
                onToggleMore={() =>
                  setMoreMenuStock((prev) =>
                    prev === stock.name ? null : stock.name
                  )
                }
                onCloseMore={() => setMoreMenuStock(null)}
              />
            );
          })
        ) : externalQuote ? (
          <WatchListItem
            stock={externalQuote}
            key={externalQuote.name}
            onOpenAnalytics={(item) => setSelectedAnalyticsStock(item)}
            isMoreOpen={moreMenuStock === externalQuote.name}
            onToggleMore={() =>
              setMoreMenuStock((prev) =>
                prev === externalQuote.name ? null : externalQuote.name
              )
            }
            onCloseMore={() => setMoreMenuStock(null)}
          />
        ) : (
          <li className="watchlist-empty-item">
            <div className="watchlist-empty-card">
              <div className="watchlist-empty-row">
                <div>
                  <div className="watchlist-empty-symbol">
                    {resolvedSymbol || "No match"}
                  </div>
                  <div className="watchlist-empty-sub">
                    {isSearchingExternal
                      ? "Checking live quote..."
                      : externalError ||
                        "Not in local watchlist (US/other tickers may not be on BSE)"}
                  </div>
                </div>

                <div className="watchlist-empty-actions">
                  {resolvedSymbol && (
                    <button
                      type="button"
                      className="watchlist-quick-buy"
                      onClick={() => generalContext.openBuyWindow(resolvedSymbol)}
                    >
                      Buy
                    </button>
                  )}
                  <button
                    type="button"
                    className="watchlist-quick-clear"
                    onClick={() => {
                      setSearchQuery("");
                      setTrendFilter("ALL");
                    }}
                  >
                    Clear
                  </button>
                </div>
              </div>
            </div>
          </li>
        )}
      </ul>

      <DoughnutChart data={data} />

      <StockAnalyticsDrawerModal
        stock={selectedAnalyticsStock}
        onClose={() => setSelectedAnalyticsStock(null)}
        onBuy={(symbol) => generalContext.openBuyWindow(symbol)}
        onSell={(symbol) => generalContext.openSellWindow(symbol)}
      />
    </div>
  );
};

export default WatchList;

const WatchListItem = ({
  stock,
  onOpenAnalytics,
  isMoreOpen,
  onToggleMore,
  onCloseMore,
}) => {
  const [showWatchlistActions, setShowWatchlistActions] = useState(false);

  const handleMouseEnter = () => {
    setShowWatchlistActions(true);
  };

  const handleMouseLeave = () => {
    setShowWatchlistActions(false);
    if (isMoreOpen) {
      onCloseMore();
    }
  };

  return (
    <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <div className="item">
        <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>
        <div className="itemInfo">
          <span className="percent">{stock.percent}</span>
          {stock.isDown ? (
            <KeyboardArrowDown className="down" />
          ) : (
            <KeyboardArrowUp className="up" />
          )}
          <span className="price">{stock.price}</span>
        </div>
      </div>
      {(showWatchlistActions || isMoreOpen) && (
        <WatchListActions
          uid={stock.name}
          onAnalyticsClick={() => onOpenAnalytics(stock)}
          onMoreClick={onToggleMore}
          isMoreOpen={isMoreOpen}
          onCloseMore={onCloseMore}
        />
      )}
    </li>
  );
};

const WatchListActions = ({
  uid,
  onAnalyticsClick,
  onMoreClick,
  isMoreOpen,
  onCloseMore,
}) => {
  const generalContext = useContext(GeneralContext);

  const handleBuyClick = () => {
    onCloseMore?.();
    generalContext.openBuyWindow(uid);
  };

  const handleSellClick = () => {
    onCloseMore?.();
    generalContext.openSellWindow(uid);
  };

  return (
    <span className="actions">
      <span>
        <Tooltip
          title="Buy (B)"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <button type="button" className="buy" onClick={handleBuyClick}>
            Buy
          </button>
        </Tooltip>
        <Tooltip
          title="Sell (S)"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <button type="button" className="sell" onClick={handleSellClick}>
            Sell
          </button>
        </Tooltip>
        <Tooltip
          title="Analytics (A)"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <button
            type="button"
            className="action"
            onClick={() => {
              onCloseMore?.();
              onAnalyticsClick();
            }}
          >
            <BarChartOutlined className="icon" />
          </button>
        </Tooltip>
        <Tooltip title="More" placement="top" arrow TransitionComponent={Grow}>
          <button
            type="button"
            className="action"
            onClick={(e) => {
              e.stopPropagation();
              onMoreClick?.();
            }}
          >
            <MoreHoriz className="icon" />
          </button>
        </Tooltip>
      </span>

      {isMoreOpen && (
        <div
          className="watchlist-more-menu"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => {
              onCloseMore?.();
              onAnalyticsClick();
            }}
          >
            Deep Analytics
          </button>
          <button type="button" onClick={handleBuyClick}>
            Quick Buy ({uid})
          </button>
          <button type="button" onClick={handleSellClick}>
            Quick Sell ({uid})
          </button>
        </div>
      )}
    </span>
  );
};

const StockAnalyticsDrawerModal = ({ stock, onClose, onBuy, onSell }) => {
  const numericPercent = useMemo(() => {
    if (!stock) return 0;
    const cleaned = parseFloat(String(stock.percent || "0").replace("%", ""));
    return Number.isNaN(cleaned) ? 0 : cleaned;
  }, [stock]);

  const series = useMemo(() => {
    if (!stock) return [];
    const ltp = Number(stock.price) || 100;
    const prevClose = ltp / (1 + numericPercent / 100 || 1);
    const waveFactors = [0.994, 0.998, 0.995, 1.004, 0.999, 1.005, 1.001, 1];

    return waveFactors.map((factor, idx) => {
      const progress = (idx + 1) / waveFactors.length;
      const value =
        idx === waveFactors.length - 1
          ? ltp
          : Number(
              (prevClose + (ltp - prevClose) * progress * factor).toFixed(2)
            );
      return {
        time: `${9 + Math.floor((idx * 6) / 7)}:${String(
          (idx * 25) % 60
        ).padStart(2, "0")}`,
        value,
      };
    });
  }, [stock, numericPercent]);

  if (!stock) return null;

  const isPositive = !stock.isDown && numericPercent >= 0;
  const values = series.map((pt) => pt.value);
  const highPrice = Math.max(...values);
  const lowPrice = Math.min(...values);
  const diff = Math.max(highPrice - lowPrice, 0.01);

  const width = 400;
  const height = 135;
  const padX = 12;
  const padY = 16;

  const polylinePoints = series
    .map((pt, i) => {
      const x =
        padX + (i / Math.max(series.length - 1, 1)) * (width - padX * 2);
      const y =
        height - padY - ((pt.value - lowPrice) / diff) * (height - padY * 2);
      return `${x},${y}`;
    })
    .join(" ");

  const lineColor = isPositive ? "#16a34a" : "#dc2626";
  const areaPoints = `${padX},${height - padY} ${polylinePoints} ${
    width - padX
  },${height - padY}`;

  return (
    <div className="analytics-backdrop" onClick={onClose}>
      <div className="analytics-modal" onClick={(e) => e.stopPropagation()}>
        <div className="analytics-header">
          <div>
            <h4 className="analytics-title">{stock.name}</h4>
            <p className="analytics-subtitle">
              LTP ₹{Number(stock.price).toFixed(2)}{" "}
              <span className={isPositive ? "up" : "down"}>
                ({stock.percent})
              </span>
            </p>
          </div>
          <button
            type="button"
            className="analytics-close"
            onClick={onClose}
            aria-label="Close analytics"
          >
            ✕
          </button>
        </div>

        <div className="analytics-chart-box">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="analytics-svg"
            role="img"
            aria-label={`${stock.name} intraday analytics`}
          >
            <polygon points={areaPoints} fill={lineColor} fillOpacity="0.12" />
            <polyline
              fill="none"
              stroke={lineColor}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={polylinePoints}
            />
          </svg>
        </div>

        <div className="analytics-stats">
          <div>
            <span>Day High</span>
            <strong>₹{highPrice.toFixed(2)}</strong>
          </div>
          <div>
            <span>Day Low</span>
            <strong>₹{lowPrice.toFixed(2)}</strong>
          </div>
          <div>
            <span>Trend</span>
            <strong className={isPositive ? "up" : "down"}>
              {isPositive ? "Bullish" : "Bearish"}
            </strong>
          </div>
        </div>

        <div className="analytics-footer">
          <button
            type="button"
            className="analytics-btn buy"
            onClick={() => {
              onClose();
              onBuy?.(stock.name);
            }}
          >
            Buy {stock.name}
          </button>
          <button
            type="button"
            className="analytics-btn sell"
            onClick={() => {
              onClose();
              onSell?.(stock.name);
            }}
          >
            Sell {stock.name}
          </button>
        </div>
      </div>
    </div>
  );
};