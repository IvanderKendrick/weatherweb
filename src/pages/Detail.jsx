import { useParams, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Wind,
  Droplets,
  Cloud,
  Eye,
  Thermometer,
  Compass,
  Clock,
} from "lucide-react";

export default function Detail() {
  const { index } = useParams();
  const location = useLocation();
  const item = location.state;
  const navigate = useNavigate();

  if (!item)
    return (
      <div className="flex items-center justify-center min-h-screen text-gray-500">
        Tidak ada data cuaca.
      </div>
    );

  return (
    <div className="min-h-screen px-4 py-6 bg-gradient-to-b from-blue-50 to-gray-100">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-700 bg-white border rounded-xl hover:bg-blue-50"
        >
          <ArrowLeft size={16} />
          Kembali
        </button>

        {/* HERO WEATHER */}
        <div className="flex flex-col items-center p-6 text-center bg-white shadow-xl rounded-3xl sm:flex-row sm:text-left sm:gap-6">
          <img src={item.image} alt={item.weather_desc} className="w-28 h-28" />

          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-800">
              {item.weather_desc}
            </h1>
            <p className="flex items-center gap-2 mt-1 text-gray-500">
              <Clock size={16} />
              {new Date(item.local_datetime).toLocaleString("id-ID")}
            </p>

            <div className="mt-4 text-5xl font-extrabold text-blue-600">
              {item.t}°C
            </div>
          </div>
        </div>

        {/* GRID INFO */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Atmosfer */}
          <Section title="Kondisi Atmosfer">
            <Info icon={<Thermometer />} label="Suhu" value={`${item.t} °C`} />
            <Info
              icon={<Droplets />}
              label="Kelembapan"
              value={`${item.hu}%`}
            />
            <Info
              icon={<Cloud />}
              label="Tutupan Awan"
              value={`${item.tcc}%`}
            />
          </Section>

          {/* Angin */}
          <Section title="Angin">
            <Info
              icon={<Compass />}
              label="Arah Angin"
              value={`${item.wd} → ${item.wd_to}`}
            />
            <Info
              icon={<Wind />}
              label="Kecepatan Angin"
              value={`${item.ws} m/s`}
            />
            <Info
              icon={<Compass />}
              label="Derajat"
              value={`${item.wd_deg}°`}
            />
          </Section>

          {/* Presipitasi */}
          <Section title="Hujan & Jarak Pandang">
            <Info label="Curah Hujan" value={`${item.tp} mm`} />
            <Info label="Jarak Pandang" value={`${item.vs} m`} />
            <Info label="Deskripsi Visibilitas" value={item.vs_text} />
          </Section>

          {/* Metadata */}
          <Section title="Informasi Teknis">
            <Info label="Kode Cuaca" value={item.weather} />
            <Info label="Weather (EN)" value={item.weather_desc_en} />
            <Info label="UTC Time" value={item.utc_datetime} />
            <Info label="Analysis Date" value={item.analysis_date} />
          </Section>
        </div>
      </div>
    </div>
  );
}

/* Reusable Components */

function Section({ title, children }) {
  return (
    <div className="p-6 bg-white shadow-md rounded-2xl">
      <h2 className="mb-4 text-lg font-semibold text-gray-800">{title}</h2>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function Info({ icon, label, value }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50 hover:bg-gray-100">
      <div className="flex items-center gap-2 text-gray-600">
        {icon && icon}
        <span className="text-sm">{label}</span>
      </div>
      <span className="font-medium text-gray-800">{value}</span>
    </div>
  );
}
