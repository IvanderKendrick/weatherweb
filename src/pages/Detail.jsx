import { useParams, useLocation, useNavigate } from "react-router-dom";

export default function Detail() {
  const { index } = useParams();
  const location = useLocation();
  const item = location.state; // data dari CardWeather

  const navigate = useNavigate();

  if (!item) return <p>Tidak ada data.</p>;

  return (
    <div className="flex flex-col items-center min-h-screen p-6 bg-gray-100">
      <div className="w-full max-w-5xl p-6 bg-white border border-gray-200 shadow-lg rounded-2xl">
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 mb-4 text-sm text-white bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          Kembali
        </button>

        <h1 className="mb-4 text-2xl font-bold text-gray-800">
          Detail Cuaca — {new Date(item.local_datetime).toLocaleString("id-ID")}
        </h1>

        <div className="flex items-center gap-4 mb-6">
          <img src={item.image} alt={item.weather_desc} className="w-20 h-20" />
          <div>
            <p className="text-xl font-semibold">{item.weather_desc}</p>
            <p className="text-sm text-gray-600">
              Suhu: <span className="font-medium">{item.t}°C</span>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 text-gray-800 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="font-semibold">Waktu Lokal</p>
            <p className="text-gray-600">{item.local_datetime}</p>
          </div>

          <div>
            <p className="font-semibold">Suhu (t)</p>
            <p className="text-gray-600">{item.t}°C</p>
          </div>

          <div>
            <p className="font-semibold">Kelembapan (hu)</p>
            <p className="text-gray-600">{item.hu}%</p>
          </div>

          <div>
            <p className="font-semibold">Tutupan Awan (tcc)</p>
            <p className="text-gray-600">{item.tcc}%</p>
          </div>

          <div>
            <p className="font-semibold">Curah Hujan (tp)</p>
            <p className="text-gray-600">{item.tp} mm</p>
          </div>

          <div>
            <p className="font-semibold">Kode Cuaca (weather)</p>
            <p className="text-gray-600">{item.weather}</p>
          </div>

          <div>
            <p className="font-semibold">Arah Angin (wd)</p>
            <p className="text-gray-600">
              {item.wd} (menuju {item.wd_to})
            </p>
          </div>

          <div>
            <p className="font-semibold">Derajat Arah Angin (wd_deg)</p>
            <p className="text-gray-600">{item.wd_deg}°</p>
          </div>

          <div>
            <p className="font-semibold">Kecepatan Angin (ws)</p>
            {/* <p className="text-gray-600">{item.ws} km/jam</p> */}
            <p className="text-gray-600">{item.ws} m/s</p>
          </div>

          <div>
            <p className="font-semibold">Jarak Pandang (vs)</p>
            <p className="text-gray-600">{item.vs} meter</p>
          </div>

          <div>
            <p className="font-semibold">Jarak Pandang (teks)</p>
            <p className="text-gray-600">{item.vs_text}</p>
          </div>

          <div>
            <p className="font-semibold">Analysis Date</p>
            <p className="text-gray-600">{item.analysis_date}</p>
          </div>
          <div>
            <p className="font-semibold">Datetime (UTC format asli)</p>
            <p className="text-gray-600">{item.datetime}</p>
          </div>

          <div>
            <p className="font-semibold">UTC Datetime</p>
            <p className="text-gray-600">{item.utc_datetime}</p>
          </div>

          <div>
            <p className="font-semibold">Deskripsi Cuaca (Inggris)</p>
            <p className="text-gray-600">{item.weather_desc_en}</p>
          </div>

          <div>
            <p className="font-semibold">Time Index</p>
            <p className="text-gray-600">{item.time_index}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
