import "../App.css";
import { useEffect, useState } from "react";
import { SearchArea } from "../components/SearchArea";
import { WeatherDisplay } from "../components/WeatherDisplay";
import { TemperatureChart } from "../components/TemperatureChart";
import { HumidityChart } from "../components/HumidityChart";
import axios from "axios";

function Home() {
  const [cuaca, setCuaca] = useState(null);
  const [code, setCode] = useState("31.71.03.1001");
  const [period, setPeriod] = useState("besok");
  // const [period, setPeriod] = useState("hari-ini");
  const [loading, setLoading] = useState(false);

  // useEffect(() => {
  //   if (!code) return;
  //   setLoading(true);
  //   fetch(`https://api.bmkg.go.id/publik/prakiraan-cuaca?adm4=${code}`)
  //     .then((response) => response.json())
  //     .then((data) => setCuaca(data))
  //     .catch((err) => console.error("Gagal mengambil data cuaca:", err))
  //     .finally(() => setLoading(false));
  // }, [code, period]);

  useEffect(() => {
    if (!code) return;
    setLoading(true);

    axios
      .get(`https://api.bmkg.go.id/publik/prakiraan-cuaca?adm4=${code}`)
      .then((res) => setCuaca(res.data))
      .catch((err) => console.error("Gagal mengambil data cuaca:", err))
      .finally(() => setLoading(false));
  }, [code, period]);

  const handleSearch = (newCode, newPeriod) => {
    setCode(newCode);
    setPeriod(newPeriod);
    // console.log(newCode, newPeriod);
  };

  return (
    <div className="p-4 App">
      <SearchArea onSearch={handleSearch} />
      {loading && <p className="text-center">Sedang memuat data...</p>}

      <div className="grid items-start grid-cols-1 gap-6 mt-6 md:grid-cols-2">
        {cuaca && !loading && WeatherDisplay({ cuaca, period })}
        <div>
          {cuaca && !loading && TemperatureChart({ cuaca, period })}
          {cuaca && !loading && HumidityChart({ cuaca, period })}
        </div>
      </div>
    </div>
  );
}

export default Home;
