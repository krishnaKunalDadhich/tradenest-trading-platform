import React, { useMemo } from "react";

const StockAnalyticsModal = ({ stock, onClose, onBuy, onSell }) => {
  // Demo intraday price points generated around stock.price
  const series = useMemo(() => {
    if (!stock) return [];
    const base = Number(stock.price) || 100;
    const pct = Number(stock.percent) || 0;
    const start = base / (1 + pct / 100);
    const multipliers = [0.992, 0.997, 0.994, 1.003, 0.998, 1.006, 1.002, 1];
    return multipliers.map((m, idx) => {
      const val =
        idx === multipliers.length - 1
          ? base
          : Number((start + (base - start) * ((idx + 1) / multipliers.length) * m).toFixed(2));
      return {
        time: `${9 + Math.floor((idx * 6) / 7)}:${String(((idx * 25) % 60)).padStart(2, "0")}`,
        price: val,
      };
    });
  }, [stock]);

  if (!stock) return null;

  const isPositive = stock.isDown === false || Number(stock.percent) >= 0;
  const prices = series.map((d) => d.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const range = maxPrice - minPrice || 1;

  const width = 420;
  const height = 140;
  const padX = 12;
  const padY = 16;

  const points = series
    .map((d, i) => {
      const x =
        padX + (i / Math.max(series.length - 1, 1)) * (width - padX * 2);
      const y =
        height - padY - ((d.price - minPrice) / range) * (height - padY * 2);
      return `${x},${y}`;
    })
    .join(" ");

  const strokeColor = isPositive ? "#16a34a" : "#dc2626";
  const areaPoints = `${padX},${height - padY} ${points} ${width - padX},${height - padY}`;

  return (
    <div className="analytics-backdrop" onClick={onClose}>
      <div className="analytics-modal" onClick={(e) => e.stopPropagation()}>
        <div className="analytics-header">
          <div>
            <h4 className="analytics-title">{stock.name}</h4>
            <p className="analytics-subtitle">
              NSE • LTP ₹{Number(stock.price).toFixed(2)}{" "}
              <span className={isPositive ? "up" : "down"}>
                ({isPositive ? "+" : ""}
                {stock.percent}%)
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
            aria-label={`${stock.name} price trend`}
          >
            <polygon
              points={areaPoints}
              fill={strokeColor}
              fillOpacity="0.12"
            />
            <polyline
              fill="none"
              stroke={strokeColor}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={points}
            />
          </svg>
        </div>

        <div className="analytics-stats">
          <div>
            <span>Session High</span>
            <strong>₹{maxPrice.toFixed(2)}</strong>
          </div>
          <div>
            <span>Session Low</span>
            <strong>₹{minPrice.toFixed(2)}</strong>
          </div>
          <div>
            <span>Change</span>
            <strong className={isPositive ? "up" : "down"}>
              {isPositive ? "+" : ""}
              {stock.percent}%
            </strong>
          </div>
        </div>

        <div className="analytics-footer">
          <button
            type="button"
            className="analytics-btn buy"
            onClick={() => {
              onClose();
              onBuy?.(stock);
            }}
          >
            Buy {stock.name}
          </button>
          <button
            type="button"
            className="analytics-btn sell"
            onClick={() => {
              onClose();
              onSell?.(stock);
            }}
          >
            Sell {stock.name}
          </button>
        </div>
      </div>
    </div>
  );
};

export default StockAnalyticsModal;