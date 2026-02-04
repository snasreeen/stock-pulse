import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  fetchStockPrices,
  StockPrice,
  addToWatchlist,
  isInWatchlist,
} from "../lib/api";
import { Heart, RefreshCw, TrendingDown, TrendingUp } from "lucide-react";

export const Dashboard = () => {
  const navigate = useNavigate();

  const [stocks, setStocks] = useState<StockPrice[]>([]);
  const [loading, setLoading] = useState(true);
  const [watchlistStatus, setWatchlistStatus] = useState<Record<string, boolean>>({});
  const [addingToWatchlist, setAddingToWatchlist] = useState<Record<string, boolean>>({});

  useEffect(() => {
    loadStocks();
    const interval = setInterval(loadStocks, 60000);
    return () => clearInterval(interval);
  }, []);

  const loadStocks = async () => {
    setLoading(true);
    try {
      const data = await fetchStockPrices();
      const validStocks = data.filter((stock) => !stock.error);
      setStocks(validStocks);

      const statusMap: Record<string, boolean> = {};
      for (const stock of validStocks) {
        statusMap[stock.symbol] = await isInWatchlist(stock.symbol);
      }
      setWatchlistStatus(statusMap);
    } catch (err) {
      console.error("Failed to load stocks", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToWatchlist = async (e: React.MouseEvent, stock: StockPrice) => {
    e.stopPropagation(); // 🔥 VERY IMPORTANT
    setAddingToWatchlist((prev) => ({ ...prev, [stock.symbol]: true }));

    try {
      await addToWatchlist(stock.symbol, stock.name);
      setWatchlistStatus((prev) => ({ ...prev, [stock.symbol]: true }));
    } catch {
      alert("Error adding to watchlist");
    } finally {
      setAddingToWatchlist((prev) => ({ ...prev, [stock.symbol]: false }));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-20">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">
              Stock Market Dashboard
            </h1>
            <p className="text-slate-400">Real-time prices in ₹</p>
          </div>

          <button
            onClick={loadStocks}
            disabled={loading}
            className="flex items-center gap-2 px-6 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-emerald-500 text-white font-semibold"
          >
            <RefreshCw size={20} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {loading && stocks.length === 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-48 bg-slate-800/40 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stocks.map((stock) => (
              <div
                key={stock.symbol}
                onClick={() => navigate(`/stock/${stock.symbol}`)}
                className="cursor-pointer bg-gradient-to-b from-slate-800/50 to-slate-900/50 border border-slate-700/50 rounded-xl p-6 hover:scale-105 transition-all"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-slate-500 text-sm">{stock.symbol}</p>
                    <p className="text-white text-lg font-semibold">{stock.name}</p>
                  </div>

                  <button
                    onClick={(e) => handleAddToWatchlist(e, stock)}
                    disabled={addingToWatchlist[stock.symbol]}
                    className={`p-2 rounded-lg ${
                      watchlistStatus[stock.symbol]
                        ? "bg-red-500/20 text-red-400"
                        : "bg-slate-700/50 text-slate-400"
                    }`}
                  >
                    <Heart
                      size={20}
                      fill={watchlistStatus[stock.symbol] ? "currentColor" : "none"}
                    />
                  </button>
                </div>

                <p className="text-3xl font-bold text-blue-400 mb-2">
                  ₹{stock.priceInr}
                </p>

                <div
                  className={`flex items-center gap-2 text-sm ${
                    stock.change >= 0 ? "text-emerald-400" : "text-red-400"
                  }`}
                >
                  {stock.change >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                  {stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
                </div>

                <p className="text-slate-500 text-xs mt-3">
                  Updated: {new Date(stock.timestamp).toLocaleTimeString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
