import { useMemo } from "react";
import debounce from "../utils/debounce";

export default function SearchBar({ searchInput, setSearchInput, setSearch }) {
  const debouncedSearch = useMemo(
    () =>
      debounce((value) => {
        setSearch(value);
      }, 500),
    [setSearch],
  );

  return (
    <div className="w-full">
      <input
        type="text"
        placeholder="🔍 Search actor, action, resource..."
        value={searchInput}
        onChange={(e) => {
          const value = e.target.value;
          setSearchInput(value);
          debouncedSearch(value);
        }}
        className="w-full rounded-xl border border-gray-300 px-4 py-3 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
      />
    </div>
  );
}
