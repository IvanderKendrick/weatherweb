import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export function HumidityChart({ cuaca, period }) {
  const index =
    period === "hari-ini"
      ? 0
      : period === "besok"
      ? 1
      : period === "lusa"
      ? 2
      : 0;

  const dataHarian = cuaca?.data?.[0]?.cuaca?.[index] || [];

  // Siapkan data untuk chart
  const chartData = dataHarian.map((item) => ({
    waktu: new Date(item.local_datetime).toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    }),
    kelembapan: item.hu,
  }));

  return (
    <div className="mt-8 bg-white/60 backdrop-blur-lg p-4 rounded-2xl shadow-lg border border-gray-200 w-full h-[300px]">
      <h3 className="mb-2 text-lg font-semibold text-gray-800">
        Grafik Kelembapan (
        {period.replace("-", " ").replace(/\b\w/g, (c) => c.toUpperCase())})
      </h3>
      <ResponsiveContainer width="100%" height="93%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />
          <XAxis dataKey="waktu" tick={{ fill: "#333" }} />
          <YAxis
            dataKey="kelembapan"
            tick={{ fill: "#333" }}
            label={{
              value: "%",
              angle: 0,
              position: "insideLeft",
              fill: "#333",
            }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(255,255,255,0.8)",
              borderRadius: "10px",
              border: "1px solid #ddd",
            }}
          />
          <Line
            type="monotone"
            dataKey="kelembapan"
            stroke="#007E6E"
            strokeWidth={3}
            dot={{ r: 4, fill: "#007E6E", strokeWidth: 2, stroke: "#fff" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
