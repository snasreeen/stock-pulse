import { useState, useEffect } from "react";
import { getWatchlist, removeFromWatchlist, fetchStockPrices, StockPrice } from "../lib/api";
import { Trash2, TrendingDown, TrendingUp, RefreshCw } from "lucide-react";

interface WatchlistItem {
  id: string;
  symbol: string;
  company_name: string;
}

export const Watchlist = () => {
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
  const [stockPrices, setStockPrices] = useState<Record<string, StockPrice>>({});
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<Record<string, boolean>>({});

  useEffect(() => {
    loadWatchlist();
  }, []);

  const loadWatchlist = async () => {
  setLoading(true);

  try {
    // 1️⃣ Load watchlist FIRST
    const data = await getWatchlist();
    setWatchlist(data);

    // 2️⃣ Prices OPTIONAL hain — fail ho sakti hain
    if (data.length > 0) {
      try {
        const symbols = data.map((item) => item.symbol);
        const prices = await fetchStockPrices(symbols);

        const priceMap: Record<string, StockPrice> = {};
        prices.forEach((price) => {
          priceMap[price.symbol] = price;
        });

        setStockPrices(priceMap);
      } catch (priceError) {
        console.warn("Price fetch failed:", priceError);
        // ❗ UI ko fail mat karo
      }
    }
  } catch (error) {
    console.error("Watchlist load failed:", error);
    alert("Error loading watchlist");
  } finally {
    setLoading(false);
  }
};

  const handleRemove = async (id: string, symbol: string) => {
    setDeleting((prev) => ({ ...prev, [id]: true }));
    try {
      await removeFromWatchlist(id);
      setWatchlist((prev) => prev.filter((item) => item.id !== id));
      setStockPrices((prev) => {
        const newPrices = { ...prev };
        delete newPrices[symbol];
        return newPrices;
      });
    } catch (error) {
      alert("Error removing from watchlist");
    } finally {
      setDeleting((prev) => ({ ...prev, [id]: false }));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex justify-between items-center mb-8 animate-fade-in">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Your Watchlist</h1>
            <p className="text-slate-400">Monitor your favorite stocks</p>
          </div>
          <button
            onClick={loadWatchlist}
            disabled={loading}
            className="flex items-center gap-2 px-6 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-emerald-500 text-white font-semibold hover:from-blue-600 hover:to-emerald-600 disabled:from-slate-600 disabled:to-slate-600 transition-all transform hover:scale-105 active:scale-95"
          >
            <RefreshCw size={20} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {loading && watchlist.length === 0 ? (
          <div className="grid gap-4">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="h-24 bg-gradient-to-b from-slate-800/30 to-slate-900/30 rounded-xl border border-slate-700/30 animate-pulse"
              />
            ))}
          </div>
        ) : watchlist.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-slate-400 text-lg mb-4">Your watchlist is empty</p>
            <p className="text-slate-500 mb-8">
              Add stocks from the dashboard to start tracking them
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {watchlist.map((item, index) => {
              const price = stockPrices[item.symbol];
              return (
                <div
                  key={item.id}
                  className="bg-gradient-to-r from-slate-800/50 to-slate-900/50 border border-slate-700/50 rounded-xl p-6 backdrop-blur-lg hover:border-slate-600/50 transition-all flex items-center justify-between hover:shadow-lg hover:shadow-slate-900/50 animate-slide-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="flex-1">
                    <p className="text-slate-500 text-sm font-medium">{item.symbol}</p>
                    <p className="text-white text-lg font-semibold">{item.company_name}</p>
                  </div>

                  {price && !price.error ? (
                    <div className="flex items-center gap-8">
                      <div className="text-right">
                        <p className="text-3xl font-bold text-blue-400">₹{price.priceInr}</p>
                        <div
                          className={`flex items-center gap-1 text-sm font-medium justify-end ${
                            price.change >= 0 ? "text-emerald-400" : "text-red-400"
                          }`}
                        >
                          {price.change >= 0 ? (
                            <TrendingUp size={16} />
                          ) : (
                            <TrendingDown size={16} />
                          )}
                          <span>
                            {price.change >= 0 ? "+" : ""}
                            {price.change.toFixed(2)} ({price.changePercent.toFixed(2)}%)
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => handleRemove(item.id, item.symbol)}
                        disabled={deleting[item.id]}
                        className="p-3 rounded-lg bg-red-500/20 border border-red-400/50 text-red-400 hover:bg-red-500/30 transition-all transform hover:scale-110 disabled:opacity-50"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleRemove(item.id, item.symbol)}
                      disabled={deleting[item.id]}
                      className="p-3 rounded-lg bg-red-500/20 border border-red-400/50 text-red-400 hover:bg-red-500/30 transition-all transform hover:scale-110 disabled:opacity-50"
                    >
                      <Trash2 size={20} />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
