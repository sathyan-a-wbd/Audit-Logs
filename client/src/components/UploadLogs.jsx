import { useState } from "react";
import API from "../services/api";
import { toast } from "react-hot-toast";
export default function UploadLogs({ onUploadSuccess }) {
  const [jsonText, setJsonText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    try {
      const logs = JSON.parse(jsonText);

      setLoading(true);

      const { data } = await API.post("/logs/bulk-upload", logs);

      toast.success(data.message);
      setJsonText("");
      onUploadSuccess();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Invalid JSON or Upload Failed",
      );
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-lg sm:p-6">
      {/* Header */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-800 sm:text-xl">
            Upload Audit Logs
          </h2>

          <p className="mt-1 text-xs text-gray-500 sm:text-sm">
            Paste a JSON array of logs and upload them to MongoDB.
          </p>
        </div>

        <div className="w-fit rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700 sm:text-sm">
          Bulk Upload
        </div>
      </div>

      {/* JSON Input */}
      <textarea
        value={jsonText}
        onChange={(e) => setJsonText(e.target.value)}
        placeholder={`[
  {
    "actor": "Sathyan",
    "role": "Admin",
    "action": "Login"
  }
]`}
        className="h-60 w-full rounded-xl border border-gray-300 bg-gray-50 p-3 font-mono text-xs outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 sm:h-72 sm:p-4 sm:text-sm"
      />

      {/* Footer */}
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-gray-500">
          Supports bulk insertion of JSON log records.
        </p>

        <button
          onClick={handleUpload}
          disabled={loading}
          className="flex w-full items-center justify-center rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-md transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <svg
                className="h-5 w-5 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  opacity="0.25"
                />
                <path
                  d="M22 12a10 10 0 0 1-10 10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
              </svg>
              Uploading...
            </span>
          ) : (
            "🚀 Upload Logs"
          )}
        </button>
      </div>
    </div>
  );
}
