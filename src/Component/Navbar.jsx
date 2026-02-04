import { Link } from "react-router-dom";

function Navbar({ isLoggedIn }) {
  return (
    <nav className="bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        
        {/* Company Branding */}
        <div className="flex flex-col">
          <span className="text-xl font-bold text-blue-600">
            OSA HR Solutions
          </span>
          <span className="text-xs text-gray-500">
            Private Limited
          </span>
        </div>

        {/* Navigation Links */}
        <div className="flex gap-6 text-sm font-medium text-gray-700">
          {!isLoggedIn && (
            <>
              <Link
                to="/login"
                className="hover:text-blue-600 transition"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="hover:text-blue-600 transition"
              >
                Signup
              </Link>
            </>
          )}

          {isLoggedIn && (
            <Link
              to="/dashboard"
              className="hover:text-blue-600 transition"
            >
              Dashboard
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
