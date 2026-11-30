
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api.js';

function BookDetail() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isActive = true;

    async function fetchBook() {
      try {
        setLoading(true);
        setError('');

        const response = await api.get(`/books/${id}`);

        if (isActive) {
          setBook(response.data);
        }
      } catch (err) {
        if (isActive) {
          setError(
            err.response?.data?.message || 'Failed to load book details.'
          );
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    fetchBook();

    return () => {
      isActive = false;
    };
  }, [id]);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-blue-950 text-white shadow-md">
        <div className="mx-auto max-w-7xl px-6 py-5">
          <Link to="/" className="text-2xl font-bold tracking-wide">
            BookShelf
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-12">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 font-medium text-blue-700 hover:text-blue-900"
        >
          ← Back to catalog
        </Link>

        {loading && (
          <div className="py-16 text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-800"></div>
            <p className="mt-4 text-slate-600">Loading book details...</p>
          </div>
        )}

        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && book && (
          <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex h-56 items-center justify-center bg-blue-50">
              <span className="text-7xl">📚</span>
            </div>

            <div className="p-8">
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-700">
                Book details
              </p>

              <h1 className="mb-3 text-3xl font-bold text-slate-900">
                {book.title}
              </h1>

              <p className="mb-8 text-lg text-slate-500">
                By {book.author}
              </p>

              <div className="grid gap-5 border-t border-slate-100 pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-slate-500">ISBN</p>
                  <p className="mt-1 font-semibold text-slate-800">{book.isbn}</p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">Total copies</p>
                  <p className="mt-1 font-semibold text-slate-800">{book.totalCopies}</p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">Genre</p>
                  <p className="mt-1 font-semibold text-slate-800">
                    {book.genre?.name || 'Not available'}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">Date added</p>
                  <p className="mt-1 font-semibold text-slate-800">
                    {book.createdAt
                      ? new Date(book.createdAt).toLocaleDateString()
                      : 'Not available'}
                  </p>
                </div>
              </div>
            </div>
          </article>
        )}

        {!loading && !error && !book && (
          <p className="rounded-xl bg-white p-8 text-center text-slate-600">
            Book not found.
          </p>
        )}
      </main>
    </div>
  );
}

export default BookDetail;
