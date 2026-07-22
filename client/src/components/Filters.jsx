export default function Filters({ severity, setSeverity, status, setStatus }) {
  return (
    <div className="flex flex-wrap gap-3">
      <select
        value={severity}
        onChange={(e) => setSeverity(e.target.value)}
        className="rounded-xl border border-gray-300 px-4 py-2 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
      >
        <option value="">All Severity</option>
        <option value="low">🟢 Low</option>
        <option value="medium">🟡 Medium</option>
        <option value="high">🔴 High</option>
      </select>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="rounded-xl border border-gray-300 px-4 py-2 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
      >
        <option value="">All Status</option>
        <option value="success">✅ Success</option>
        <option value="failed">❌ Failed</option>
      </select>
    </div>
  );
}
