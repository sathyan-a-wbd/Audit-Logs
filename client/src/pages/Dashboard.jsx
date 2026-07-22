import { useEffect, useState } from "react";
import API from "../services/api";
import debounce from "../utils/debounce";
import SearchBar from "../components/SearchBar";
import Filters from "../components/Filters";
import LogTable from "../components/LogTable";
import Pagination from "../components/Pagination";
import Sort from "../components/Sort";
import Loading from "../components/Loading";
import UploadLogs from "../components/UploadLogs";

export default function Dashboard() {
  const [logs, setLogs] = useState([]);
  console.log(logs);
  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(1);

  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [severity, setSeverity] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [sortBy, setSortBy] = useState("timestamp");
  const [order, setOrder] = useState("desc");
  const [loading, setLoading] = useState(false);

  const fetchLogs = async () => {
    try {
      setLoading(true);
      const { data } = await API.get("/logs/", {
        params: {
          page,
          limit: 10,
          search,
          severity,
          status,
          sortBy,
          order,
        },
      });

      setLogs(data.logs);

      setTotalPages(data.totalPages);
    } catch (error) {
      setError(error?.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [page, search, severity, status, sortBy, order]);

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto max-w-7xl p-4 md:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800">
            Security Audit Logs Dashboard
          </h1>

          <p className="mt-2 text-slate-500">
            Monitor, search and analyze security audit events.
          </p>
        </div>

        {/* Controls */}
        <div className="mb-6 rounded-2xl bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex-1">
              <SearchBar
                searchInput={searchInput}
                setSearchInput={setSearchInput}
                setSearch={setSearch}
              />
            </div>

            <div className="flex flex-col gap-3 md:flex-row">
              <Filters
                severity={severity}
                setSeverity={setSeverity}
                status={status}
                setStatus={setStatus}
              />

              <Sort
                sortBy={sortBy}
                setSortBy={setSortBy}
                order={order}
                setOrder={setOrder}
              />
            </div>
          </div>
        </div>

        {/* Upload */}
        <div className="mb-6 rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-slate-800">
            Bulk Upload Logs
          </h2>

          <UploadLogs onUploadSuccess={fetchLogs} />
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-red-600">
            {error}
          </div>
        )}

        {/* Table */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          {loading ? (
            <div className="flex h-64 items-center justify-center">
              <Loading />
            </div>
          ) : (
            <LogTable
              logs={logs}
              setOrder={setOrder}
              setSortBy={setSortBy}
              order={order}
              sortBy={sortBy}
            />
          )}
        </div>

        {/* Empty State */}
        {!loading && logs.length === 0 && (
          <div className="mt-6 rounded-xl bg-white p-10 text-center shadow-sm">
            <h3 className="text-lg font-semibold text-slate-700">
              No logs found
            </h3>

            <p className="mt-2 text-slate-500">
              Try changing filters or upload some log data.
            </p>
          </div>
        )}

        {/* Pagination */}
        <div className="mt-6 flex justify-center">
          <Pagination page={page} setPage={setPage} totalPages={totalPages} />
        </div>
      </div>
    </div>
  );
}
