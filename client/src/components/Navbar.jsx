
import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

function Navbar() {
  const { readingList } = useReadingList();

  return (
    <header className="bg-blue-950 text-white shadow-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link to="/" className="text-2xl font-bold tracking-wide">
          BookShelf
        </Link>

        <div className="flex items-center gap-5 text-sm">
          <span className="text-blue-200">
            Reading list: {readingList.length}
          </span>

          <Link to="/login" className="hover:text-blue-200">
            Login
          </Link>

          <Link to="/register" className="hover:text-blue-200">
            Register
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
