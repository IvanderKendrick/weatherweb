export function PeriodDropdown({ value, onChange }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
    >
      <option value="hari-ini">Hari Ini</option>
      <option value="besok">Besok</option>
      <option value="lusa">Lusa</option>
    </select>
  );
}
