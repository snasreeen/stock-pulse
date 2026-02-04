import { Link, useNavigate, useLocation } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { LogOut, TrendingUp } from "lucide-react";

export const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed w-full top-0 z-50 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-slate-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link
            to="/"
            className="flex items-center gap-2 text-2xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent hover:from-blue-300 hover:to-emerald-300 transition-all"
          >
            <TrendingUp size={28} className="text-blue-400" />
            StockPulse
          </Link>

          <div className="hidden md:flex items-center gap-1">
            <Link
              to="/"
              className={`px-4 py-2 rounded-lg transition-all ${
                isActive("/")
                  ? "bg-blue-500/20 text-blue-300 border border-blue-400/50"
                  : "text-slate-300 hover:text-white hover:bg-slate-700/50"
              }`}
            >
              Home
            </Link>
            <Link
              to="/dashboard"
              className={`px-4 py-2 rounded-lg transition-all ${
                isActive("/dashboard")
                  ? "bg-blue-500/20 text-blue-300 border border-blue-400/50"
                  : "text-slate-300 hover:text-white hover:bg-slate-700/50"
              }`}
            >
              Dashboard
            </Link>
            <Link
              to="/watchlist"
              className={`px-4 py-2 rounded-lg transition-all ${
                isActive("/watchlist")
                  ? "bg-blue-500/20 text-blue-300 border border-blue-400/50"
                  : "text-slate-300 hover:text-white hover:bg-slate-700/50"
              }`}
            >
              Watchlist
            </Link>
            <Link
              to="/about"
              className={`px-4 py-2 rounded-lg transition-all ${
                isActive("/about")
                  ? "bg-blue-500/20 text-blue-300 border border-blue-400/50"
                  : "text-slate-300 hover:text-white hover:bg-slate-700/50"
              }`}
            >
              About
            </Link>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/20 text-red-300 border border-red-400/50 hover:bg-red-500/30 transition-all"
          >
            <LogOut size={18} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};
