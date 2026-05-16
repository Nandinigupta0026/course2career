import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 flex justify-between items-center shadow-md">
      <Link to="/" className="text-xl font-bold text-white tracking-tight">
        Course<span className="text-blue-200">2</span>Career
      </Link>

      <div className="flex gap-2">
        <Link to="/" className="text-sm text-white/80 hover:text-white hover:bg-white/15 px-4 py-2 rounded-lg transition-all">
          Home
        </Link>
        <Link to="/upload" className="text-sm text-white/80 hover:text-white hover:bg-white/15 px-4 py-2 rounded-lg transition-all">
          Upload
        </Link>
        <Link to="/result" className="text-sm text-white/80 hover:text-white hover:bg-white/15 px-4 py-2 rounded-lg transition-all">
          Result
        </Link>
        <Link to="/history" className="text-sm bg-white text-blue-600 font-semibold px-4 py-2 rounded-lg shadow-sm">
          History
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;