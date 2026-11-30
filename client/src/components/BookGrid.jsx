
import { useEffect, useState } from 'react';
import api from '../services/api.js';
import BookCard from './BookCard.jsx';

function BookGrid({ genreId, search, sortBy }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isActive = true;

    async function fetchBooks() {
      try {
        setLoading(true);
        setError('');

        const response = await api.get('/books', {
          params: {
            genreId: genreId || undefined,
            search: search || undefined,
          },
        });

        if (isActive) {
          setBooks(response.data.data);
        }
      } catch (err) {
        if (isActive) {
          setError(
            err.response?.data?.message ||
              'Failed to load books. Please try again.'
          );
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    fetchBooks();

    return () => {
      isActive = false;
    };
  }, [genreId, search]);

  if (loading) {
    return (
      <div className="py-16 text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-800"></div>
        <p className="mt-4 text-slate-600">Loading books...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
        <p className="font-medium text-red-700">{error}</p>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white px-6 py-16 text-center">
        <p className="mb-2 text-3xl">📖</p>
        <h3 className="text-lg font-semibold text-slate-800">
          No books found
        </h3>
        <p className="mt-2 text-sm text-slate-500">
          Try another search term or select a different genre.
        </p>
      </div>
    );
  }

  const sortedBooks = [...books].sort((a, b) =>
    (a[sortBy] || '').localeCompare(b[sortBy] || '')
  );

  return (
    <section>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800">
          Available Books
        </h2>

        <span className="text-sm text-slate-500">
          {books.length} books
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {sortedBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </section>
  );
}

export default BookGrid;
