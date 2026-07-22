export default function Sort({ sortBy, setSortBy, order, setOrder }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        className="rounded-xl border border-gray-300 px-4 py-2 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
      >
        <option value="timestamp">Timestamp</option>
        <option value="actor">Actor</option>
        <option value="role">Role</option>
        <option value="severity">Severity</option>
        <option value="status">Status</option>
        <option value="region">Region</option>
      </select>

      <button
        onClick={() => setOrder(order === "asc" ? "desc" : "asc")}
        className="rounded-xl bg-blue-600 px-4 py-2 text-white shadow transition hover:bg-blue-700"
      >
        {order === "asc" ? "↑ Ascending" : "↓ Descending"}
      </button>
    </div>
  );
}
