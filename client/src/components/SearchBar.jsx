
import { useEffect, useState } from 'react';

function SearchBar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(searchTerm);
    }, 400);

    return () => {
      clearTimeout(timer);
    };
  }, [searchTerm, onSearch]);

  return (
    <div className="w-full">
      <label
        htmlFor="book-search"
        className="mb-2 block text-sm font-medium text-slate-700"
      >
        Search books
      </label>

      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400">
          ⌕
        </span>

        <input
          id="book-search"
          type="text"
          placeholder="Search by title or author..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white py-3 pl-11 pr-4 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
        />
      </div>
    </div>
  );
}

export default SearchBar;
