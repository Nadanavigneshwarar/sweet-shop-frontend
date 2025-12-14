import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-pink-600 text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold flex items-center gap-2">
        Sweet Shop <span>🍬</span>
      </h1>

      <div className="flex gap-6 font-medium">
        <Link to="/" className="hover:underline">
          Dashboard
        </Link>
        <Link to="/login" className="hover:underline">
          Login
        </Link>
        <Link to="/register" className="hover:underline">
          Register
        </Link>
        <Link to="/admin" className="hover:underline">
          Admin
        </Link>
      </div>
    </nav>
  );
}
