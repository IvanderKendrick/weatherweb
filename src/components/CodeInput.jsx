export function CodeInput({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Masukkan kode wilayah"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="flex-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
    />
  );
}
