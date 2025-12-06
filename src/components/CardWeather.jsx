import { useNavigate } from "react-router-dom";

export function CardWeather({ item, index }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/detail/${index}`, { state: item })}
      className="flex items-center justify-between p-4 rounded-2xl shadow-md border border-gray-200
      bg-white/70 backdrop-blur-lg transition hover:scale-[1.02] hover:bg-white/90 cursor-pointer"
    >
      <div className="flex flex-col">
        <p className="text-sm text-gray-600">
          {new Date(item.local_datetime).toLocaleString("id-ID", {
            weekday: "long",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>

        <p className="text-lg font-semibold text-gray-900">
          {item.weather_desc}
          <span className="text-blue-700">({item.t}°C)</span>
        </p>

        <p className="text-xs text-gray-700">
          Kelembapan: {item.hu}% | Angin: {item.wd} | Kecepatan: {item.ws} m/s
        </p>
      </div>

      <img
        src={item.image}
        alt={item.weather_desc}
        className="object-contain w-14 h-14 drop-shadow-sm"
      />
    </div>
  );
}
