import React from "react";
import { Outlet, Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";

function Layout() {
  const { darkMode, toggleDarkMode } = useTheme();
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link
            to="/"
            className="text-2xl font-bold text-gray-800 dark:text-white"
          >
            DevJourney
          </Link>

          <nav className="flex items-center gap-4">
            <Link
              to="/"
              className="text-gray-600 dark:text-gray-300 hover:text-blue-600"
            >
              Dashboard
            </Link>
            <Link
              to="/projects"
              className="text-gray-600 dark:text-gray-300 hover:text-blue-600"
            >
              Projekte
            </Link>
            <Link
              to="/snippets"
              className="text-gray-600 dark:text-gray-300 hover:text-blue-600"
            >
              Snippets
            </Link>
            <Link
              to="/notes"
              className="text-gray-600 dark:text-gray-300 hover:text-blue-600"
            >
              Notizen
            </Link>
            <Link
              to="/api-playground"
              className="text-gray-600 dark:text-gray-300 hover:text-blue-600"
            >
              API
            </Link>

            {user && (
              <div className="flex items-center gap-3 ml-4 pl-4 border-l border-gray-200 dark:border-gray-700">
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  👤 {user.name}
                </span>
                <button
                  onClick={logout}
                  className="px-3 py-1.5 bg-red-500 text-white text-sm rounded-lg hover:bg-red-600 transition-colors"
                >
                  Logout
                </button>
              </div>
            )}

            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700"
            >
              {darkMode ? "☀️" : "🌙"}
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <Outlet />
      </main>

      <footer className="bg-white dark:bg-gray-800 border-t dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-4 text-center text-gray-600 dark:text-gray-400">
          DevJourney © {new Date().getFullYear()}
        </div>
      </footer>
    </div>
  );
}

export default Layout;
