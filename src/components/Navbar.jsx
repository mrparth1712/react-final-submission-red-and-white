import { Link } from "react-router-dom";

export default function Navbar({ isLoggedIn, setIsLoggedIn }) {
  return (
    <nav className="w-full shadow-lg bg-white/70 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-600 tracking-wide">
          MyShop
        </h1>

        {/* Nav Links */}
        <div className="flex items-center gap-6 text-lg font-medium">
          <Link
            to="/"
            className="hover:text-blue-600 transition-all duration-300 hover:scale-105"
          >
            Home
          </Link>

          <Link
            to="/shop"
            className="hover:text-blue-600 transition-all duration-300 hover:scale-105"
          >
            Products
          </Link>

          {!isLoggedIn ? (
            <Link
              to="/login"
              className="px-4 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Login
            </Link>
          ) : (
            <button
              onClick={() => setIsLoggedIn(false)}
              className="px-4 py-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
