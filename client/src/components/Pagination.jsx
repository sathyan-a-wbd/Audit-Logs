export default function Pagination({ page, setPage, totalPages }) {
  return (
    <div className="flex items-center justify-center gap-4 py-4">
      <button
        disabled={page === 1}
        onClick={() => setPage((p) => p - 1)}
        className="rounded-lg bg-gray-800 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
      >
        ← Prev
      </button>

      <span className="rounded-lg bg-gray-100 px-4 py-2 font-semibold">
        {page} / {totalPages}
      </span>

      <button
        disabled={page === totalPages}
        onClick={() => setPage((p) => p + 1)}
        className="rounded-lg bg-gray-800 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
      >
        Next →
      </button>
    </div>
  );
}
