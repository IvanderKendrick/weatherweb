import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export function TemperatureChart({ cuaca, period }) {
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
    suhu: item.t,
  }));

  return (
    <div className="mt-8 bg-white/60 backdrop-blur-lg p-4 rounded-2xl shadow-lg border border-gray-200 w-full h-[300px]">
      <h3 className="text-lg font-semibold text-gray-800 mb-2">
        Grafik Suhu (
        {period.replace("-", " ").replace(/\b\w/g, (c) => c.toUpperCase())})
      </h3>
      <ResponsiveContainer width="100%" height="93%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />
          <XAxis dataKey="waktu" tick={{ fill: "#333" }} />
          <YAxis
            dataKey="suhu"
            tick={{ fill: "#333" }}
            label={{
              value: "°C",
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
            dataKey="suhu"
            stroke="#2563eb"
            strokeWidth={3}
            dot={{ r: 4, fill: "#2563eb", strokeWidth: 2, stroke: "#fff" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
