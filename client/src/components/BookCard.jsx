
import { Link } from 'react-router-dom';

function BookCard({ book }) {
  return (
    <article className="group flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
      <div className="mb-5 flex h-36 items-center justify-center rounded-lg bg-blue-50">
        <span className="text-5xl">📚</span>
      </div>

      <div className="flex-1">
        <h3 className="mb-2 text-xl font-bold text-slate-900 group-hover:text-blue-700">
          {book.title}
        </h3>

        <p className="mb-4 text-sm text-slate-500">
          By {book.author}
        </p>

        <div className="space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
          <p>
            <span className="font-medium text-slate-800">ISBN:</span>{' '}
            {book.isbn}
          </p>

          <p>
            <span className="font-medium text-slate-800">Copies:</span>{' '}
            {book.totalCopies}
          </p>
        </div>
      </div>

      <Link
        to={`/books/${book.id}`}
        className="mt-6 inline-flex items-center justify-center rounded-lg bg-blue-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
      >
        View book details →
      </Link>
    </article>
  );
}

export default BookCard;
