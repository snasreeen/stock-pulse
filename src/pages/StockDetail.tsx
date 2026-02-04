import { useParams } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const mockData = [
  { time: "10:00", price: 120 },
  { time: "11:00", price: 125 },
  { time: "12:00", price: 123 },
  { time: "13:00", price: 130 },
  { time: "14:00", price: 128 },
  { time: "15:00", price: 135 },
];

export const StockDetail = () => {
  const { symbol } = useParams();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 pt-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-2">
          {symbol}
        </h1>
        <p className="text-slate-400 mb-8">
          Price movement (demo graph)
        </p>

        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockData}>
              <XAxis dataKey="time" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="price"
                stroke="#38bdf8"
                strokeWidth={3}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
