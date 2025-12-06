import { CardWeather } from "./CardWeather";

export function WeatherDisplay({ cuaca, period }) {
  const index =
    period === "hari-ini"
      ? 0
      : period === "besok"
      ? 1
      : period === "lusa"
      ? 2
      : 0;

  const dataHarian = cuaca?.data?.[0]?.cuaca?.[index] || [];

  return (
    <div className="w-full max-w-6xl p-6 mx-auto mt-8 text-left border border-gray-200 shadow-lg bg-white/60 backdrop-blur-lg rounded-2xl">
      <h2 className="mb-2 text-3xl font-bold text-gray-800">
        {cuaca.lokasi?.desa}, {cuaca.lokasi?.kotkab}
      </h2>
      <p className="mb-6 text-gray-600">
        Provinsi: <span className="font-medium">{cuaca.lokasi?.provinsi}</span>|
        Zona Waktu:
        <span className="font-medium">{cuaca.lokasi?.timezone}</span>
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {dataHarian.map((item, i) => (
          <CardWeather key={i} item={item} index={i} />
        ))}
      </div>
    </div>
  );
}
