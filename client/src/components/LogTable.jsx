const columns = [
  { key: "actor", label: "Actor" },
  { key: "role", label: "Role" },
  { key: "action", label: "Action" },
  { key: "resource", label: "Resource" },
  { key: "severity", label: "Severity" },
  { key: "status", label: "Status" },
  { key: "ipAddress", label: "IP Address" },
  { key: "region", label: "Region" },
  { key: "timestamp", label: "Timestamp" },
];
import { MdDelete } from "react-icons/md";

export default function LogTable({ logs, sortBy, setSortBy, order, setOrder }) {
  const handleSort = (field) => {
    if (sortBy === field) {
      setOrder(order === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setOrder("asc");
    }
  };

  const severityBadge = (severity) => {
    switch (severity?.toLowerCase()) {
      case "high":
        return "bg-red-100 text-red-700";
      case "medium":
        return "bg-yellow-100 text-yellow-700";
      case "low":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const statusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case "success":
        return "bg-green-100 text-green-700";
      case "failed":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  onClick={() => handleSort(column.key)}
                  className="cursor-pointer whitespace-nowrap px-6 py-4 text-left font-semibold text-gray-700 transition hover:bg-gray-100"
                >
                  <div className="flex items-center gap-1">
                    {column.label}

                    {sortBy === column.key && (
                      <span className="text-blue-600">
                        {order === "asc" ? "↑" : "↓"}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {logs.length > 0 ? (
              logs.map((log) => (
                <tr key={log._id} className="transition hover:bg-gray-50">
                  <td className="whitespace-nowrap px-6 py-4 font-medium text-gray-900">
                    {log.actor}
                  </td>

                  <td className="px-6 py-4 text-gray-600">{log.role}</td>

                  <td className="px-6 py-4 text-gray-600">{log.action}</td>

                  <td className="px-6 py-4 text-gray-600">{log.resource}</td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${severityBadge(
                        log.severity,
                      )}`}
                    >
                      {log.severity}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${statusBadge(
                        log.status,
                      )}`}
                    >
                      {log.status}
                    </span>
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-gray-600">
                    {log.ipAddress}
                  </td>

                  <td className="px-6 py-4 text-gray-600">{log.region}</td>

                  <td className="whitespace-nowrap px-6 py-4 text-gray-500">
                    {new Date(log.timestamp).toLocaleString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={9} className="py-12 text-center text-gray-500">
                  No logs found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
