import { useState } from "react";
import data from "../data.json";

export function CodeInput({ value, onChange }) {
  const [query, setQuery] = useState("");
  const [showResults, setShowResults] = useState(false);

  const results = query.length
    ? data.filter((item) =>
        item.nama.toLowerCase().includes(query.toLowerCase()),
      )
    : [];

  const handleSelect = (item) => {
    onChange(item.kode);
    setQuery(item.nama);
    setShowResults(false);
  };

  return (
    <div className="relative flex-1">
      <input
        type="text"
        placeholder="Cari nama wilayah"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setShowResults(true);
        }}
        className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      {showResults && results.length > 0 && (
        <ul className="absolute z-10 w-full mt-1 overflow-auto bg-white border border-gray-200 rounded-xl max-h-60">
          {results.map((item) => (
            <li
              key={item.kode}
              onClick={() => handleSelect(item)}
              className="px-4 py-2 cursor-pointer hover:bg-blue-50"
            >
              <div className="font-medium">{item.nama}</div>
              <div className="text-sm text-gray-500">{item.kode}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
