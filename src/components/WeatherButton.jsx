export function WeatherButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition"
    >
      Cari Cuaca
    </button>
  );
}
