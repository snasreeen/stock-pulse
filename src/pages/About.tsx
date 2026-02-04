import { Code2, Github, Zap, Lock, BarChart3, Globe } from "lucide-react";

export const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center mb-20 animate-fade-in">
          <h1 className="text-5xl font-bold text-white mb-4">About StockPulse</h1>
          <p className="text-xl text-slate-400">
            An educational platform for learning about stock markets
          </p>
        </div>

        <div className="bg-gradient-to-b from-blue-500/10 to-emerald-500/10 border border-blue-400/30 rounded-2xl p-8 md:p-12 backdrop-blur-lg mb-16">
          <p className="text-lg text-slate-300 leading-relaxed mb-4">
            StockPulse is an educational stock market dashboard designed for students, hackathon participants, and finance enthusiasts who want to learn about real-time stock prices and market tracking.
          </p>
          <p className="text-lg text-slate-300 leading-relaxed">
            This platform provides a hands-on experience with live market data, helping users understand how stock prices work and how to build investment tracking applications.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-gradient-to-b from-slate-800/50 to-slate-900/50 border border-slate-700/50 rounded-xl p-8 backdrop-blur-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 border border-blue-400/50 flex items-center justify-center">
                <Code2 size={24} className="text-blue-400" />
              </div>
              <h2 className="text-2xl font-bold text-white">Tech Stack</h2>
            </div>
            <ul className="space-y-2 text-slate-300">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                React 18 + Vite
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                TypeScript
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                Tailwind CSS
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                Supabase (Auth & Database)
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                Twelve Data API
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                Lucide React Icons
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-b from-slate-800/50 to-slate-900/50 border border-slate-700/50 rounded-xl p-8 backdrop-blur-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center">
                <Zap size={24} className="text-emerald-400" />
              </div>
              <h2 className="text-2xl font-bold text-white">Features</h2>
            </div>
            <ul className="space-y-2 text-slate-300">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                Real-time stock prices
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                Live price conversion to INR
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                Personal watchlist tracking
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                Secure authentication
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                Responsive design
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                Real-time data updates
              </li>
            </ul>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-gradient-to-b from-slate-800/50 to-slate-900/50 border border-slate-700/50 rounded-xl p-8 backdrop-blur-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-red-500/20 border border-red-400/50 flex items-center justify-center">
                <Lock size={24} className="text-red-400" />
              </div>
              <h2 className="text-2xl font-bold text-white">Security</h2>
            </div>
            <ul className="space-y-2 text-slate-300">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-400"></span>
                Secure email/password authentication
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-400"></span>
                Hashed passwords (Supabase Auth)
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-400"></span>
                Server-side API key storage
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-400"></span>
                Row-level security (RLS)
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-400"></span>
                User-specific data access
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-b from-slate-800/50 to-slate-900/50 border border-slate-700/50 rounded-xl p-8 backdrop-blur-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-yellow-500/20 border border-yellow-400/50 flex items-center justify-center">
                <BarChart3 size={24} className="text-yellow-400" />
              </div>
              <h2 className="text-2xl font-bold text-white">Educational Purpose</h2>
            </div>
            <p className="text-slate-300 mb-4">
              This project is designed exclusively for educational purposes. It demonstrates:
            </p>
            <ul className="space-y-2 text-slate-300">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
                Modern full-stack development
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
                Real-time API integration
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
                User authentication patterns
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-500/10 to-red-600/10 border border-red-400/30 rounded-2xl p-8 md:p-12 backdrop-blur-lg text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Globe size={28} className="text-red-400" />
            <h2 className="text-2xl font-bold text-white">Important Disclaimer</h2>
          </div>
          <p className="text-lg text-slate-300 leading-relaxed">
            This platform is NOT a real trading platform. It does NOT facilitate actual stock purchases, sales, or financial transactions. This is purely an educational tool to help students understand stock market concepts and real-time data visualization. Always conduct proper research and consult financial advisors before making real investment decisions.
          </p>
        </div>
      </div>
    </div>
  );
};
