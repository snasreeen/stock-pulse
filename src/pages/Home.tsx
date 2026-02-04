import { Link } from "react-router-dom";
import { TrendingUp, BarChart3, Heart, Info } from "lucide-react";

export const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center py-20 animate-fade-in">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent leading-tight">
              Real-Time Stock Market Dashboard
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Track live stock prices, build your watchlist, and learn about the markets. Designed for students and enthusiasts to understand stock market fundamentals.
            </p>
            <div className="flex gap-4 flex-wrap mb-12">
              <Link
                to="/dashboard"
                className="px-8 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-emerald-500 text-white font-semibold hover:from-blue-600 hover:to-emerald-600 transition-all transform hover:scale-105 active:scale-95"
              >
                View Dashboard
              </Link>
              <Link
                to="/about"
                className="px-8 py-3 rounded-lg bg-slate-700/50 border border-slate-600 text-slate-200 font-semibold hover:bg-slate-700 transition-all"
              >
                Learn More
              </Link>
            </div>
          </div>

          <div className="relative h-96 md:h-full hidden md:flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-emerald-500/10 rounded-2xl blur-3xl animate-pulse"></div>
            <div className="relative z-10 space-y-4">
              <div className="p-6 rounded-xl bg-slate-800/50 border border-blue-400/30 backdrop-blur-lg animate-slide-up" style={{animationDelay: "0s"}}>
                <div className="flex items-center gap-3 mb-2">
                  <TrendingUp size={20} className="text-blue-400" />
                  <p className="text-slate-300 font-medium">AAPL</p>
                </div>
                <p className="text-3xl font-bold text-blue-400">₹8,234</p>
              </div>
              <div className="p-6 rounded-xl bg-slate-800/50 border border-emerald-400/30 backdrop-blur-lg animate-slide-up" style={{animationDelay: "0.1s"}}>
                <div className="flex items-center gap-3 mb-2">
                  <BarChart3 size={20} className="text-emerald-400" />
                  <p className="text-slate-300 font-medium">GOOGL</p>
                </div>
                <p className="text-3xl font-bold text-emerald-400">₹11,542</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 py-20">
          <div className="p-8 rounded-xl bg-gradient-to-b from-slate-800/50 to-slate-900/50 border border-slate-700/50 backdrop-blur-lg hover:border-blue-400/50 transition-all hover:shadow-lg hover:shadow-blue-500/20 group">
            <div className="w-12 h-12 rounded-lg bg-blue-500/20 border border-blue-400/50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <TrendingUp className="text-blue-400" size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Live Prices</h3>
            <p className="text-slate-400">
              Get real-time stock prices in Indian Rupees with instant updates every moment.
            </p>
          </div>

          <div className="p-8 rounded-xl bg-gradient-to-b from-slate-800/50 to-slate-900/50 border border-slate-700/50 backdrop-blur-lg hover:border-emerald-400/50 transition-all hover:shadow-lg hover:shadow-emerald-500/20 group">
            <div className="w-12 h-12 rounded-lg bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Heart className="text-emerald-400" size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Smart Watchlist</h3>
            <p className="text-slate-400">
              Create personalized watchlists to track your favorite stocks and monitor their performance.
            </p>
          </div>

          <div className="p-8 rounded-xl bg-gradient-to-b from-slate-800/50 to-slate-900/50 border border-slate-700/50 backdrop-blur-lg hover:border-cyan-400/50 transition-all hover:shadow-lg hover:shadow-cyan-500/20 group">
            <div className="w-12 h-12 rounded-lg bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Info className="text-cyan-400" size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Educational</h3>
            <p className="text-slate-400">
              Learn stock market fundamentals with a user-friendly interface designed for beginners.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-slate-800/30 to-slate-900/30 border border-slate-700/50 rounded-2xl p-8 md:p-12 backdrop-blur-lg text-center mb-20">
          <p className="text-slate-400 mb-4">For Educational Purposes Only</p>
          <p className="text-slate-300 max-w-2xl mx-auto">
            This platform is designed to help students and enthusiasts understand stock market concepts. This is not a real trading platform and does not involve real money transactions.
          </p>
        </div>
      </div>
    </div>
  );
};
