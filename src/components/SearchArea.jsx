import { useState } from "react";
import { CodeInput } from "./CodeInput";
import { WeatherButton } from "./WeatherButton";
import { PeriodDropdown } from "./PeriodDropdown";

export function SearchArea({ onSearch }) {
  const [code, setCode] = useState("31.71.03.1001");
  const [period, setPeriod] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!code.trim()) return;
    onSearch(code.trim(), period);
  };

  return (
    <div className="flex flex-col items-center justify-center w-full gap-3 p-4">
      <h2 className="text-xl font-semibold text-gray-800">
        Cari Prakiraan Cuaca
      </h2>
      <form
        onSubmit={handleSubmit}
        className="flex flex-wrap items-center justify-center w-full max-w-md gap-2"
      >
        <CodeInput value={code} onChange={setCode} />
        <PeriodDropdown value={period} onChange={setPeriod} />
        <WeatherButton onClick={handleSubmit} />
      </form>
      <p className="text-sm text-gray-500">
        Masukkan kode wilayah BMKG (contoh: 31.71.03.1001)
      </p>
    </div>
  );
}
