import { useEffect, useState } from "react";

export default function StockCard({ symbol = "RELIANCE" }) {
  const [stock, setStock] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function fetchStockQuote() {
      setLoading(true);
      setError("");

      try {
        const res = await fetch(`http://localhost:3002/stockQuote/${symbol}`);
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Price fetch nahi ho paya");
        }

        if (isMounted) {
          setStock(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message);
          setStock(null);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    if (symbol) {
      fetchStockQuote();
    }

    return () => {
      isMounted = false;
    };
  }, [symbol]);

  if (loading) {
    return <div className="p-3 border rounded">Loading {symbol}...</div>;
  }

  if (error) {
    return (
      <div className="p-3 border rounded text-danger">
        <strong>{symbol}:</strong> {error}
      </div>
    );
  }

  return (
    <div className="p-3 border rounded shadow-sm d-flex justify-content-between align-items-center">
      <div>
        <h5 className="mb-1">{stock.name}</h5>
        <small className="text-muted">BSE Live Quote</small>
      </div>

      <div className="text-end">
        <div className="fw-bold fs-5">₹{stock.price}</div>
        <span className={stock.isLoss ? "text-danger" : "text-success"}>
          {stock.isLoss ? "▼" : "▲"} {stock.day}
        </span>
      </div>
    </div>
  );
}