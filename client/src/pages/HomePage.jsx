
import { useCallback, useEffect, useState } from 'react';
import api from '../services/api.js';
import BookGrid from '../components/BookGrid.jsx';
import SearchBar from '../components/SearchBar.jsx';

function HomePage() {
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');
  const [genres, setGenres] = useState([]);
  const [sortBy, setSortBy] = useState('title');

  useEffect(() => {
    async function fetchGenres() {
      try {
        const response = await api.get('/genres');
        setGenres(response.data);
      } catch (error) {
        console.error('Failed to load genres:', error);
      }
    }

    fetchGenres();
  }, []);

  const handleSearch = useCallback((searchTerm) => {
    setSearch(searchTerm);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-blue-950 text-white shadow-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <h1 className="text-2xl font-bold tracking-wide">BookShelf</h1>
          <span className="text-sm text-blue-200">
            Your Library, Your World
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-12">
        <section className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-700">
            Discover your next read
          </p>

          <h2 className="mb-3 text-4xl font-bold text-slate-900">
            Explore Our Collection
          </h2>

          <p className="max-w-2xl text-slate-600">
            Browse our books, discover new subjects and find something worth reading.
          </p>
        </section>

        <section className="mb-8 flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:flex-row md:items-end">
          <div className="flex-1">
            <SearchBar onSearch={handleSearch} />
          </div>

          <div className="flex flex-col gap-2 md:w-56">
            <label htmlFor="genre-filter" className="text-sm font-medium text-slate-700">
              Filter by genre
            </label>

            <select
              id="genre-filter"
              value={genreId}
              onChange={(event) => setGenreId(event.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-700 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            >
              <option value="">All genres</option>
              {genres.map((genre) => (
                <option key={genre.id} value={genre.id}>
                  {genre.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2 md:w-48">
            <label htmlFor="sort-books" className="text-sm font-medium text-slate-700">
              Sort by
            </label>

            <select
              id="sort-books"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-700 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            >
              <option value="title">Title</option>
              <option value="author">Author</option>
            </select>
          </div>
        </section>

        <BookGrid genreId={genreId} search={search} sortBy={sortBy} />
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500">
        Library Management System
      </footer>
    </div>
  );
}

export default HomePage;
