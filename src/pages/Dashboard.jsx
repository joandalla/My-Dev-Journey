import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { useProjects } from "../hooks/useProjects";

function Dashboard() {
  const { darkMode, toggleDarkMode } = useTheme();
  const { user } = useAuth();
  const { projects, isLoading } = useProjects();

  // useMemo für Statistiken - wird nur neu berechnet wenn sich projects ändert
  const stats = useMemo(() => {
    console.log("📊 Statistiken neu berechnet");

    const total = projects.length;
    const active = projects.filter((p) => p.status === "active").length;
    const completed = projects.filter((p) => p.status === "completed").length;

    // Fortschritt in Prozent
    const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

    // Neueste 3 Projekte
    const latestProjects = [...projects]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 3);

    // Meistgenutzte Technologien
    const techCount = {};
    projects.forEach((p) => {
      p.technologies?.forEach((tech) => {
        techCount[tech] = (techCount[tech] || 0) + 1;
      });
    });

    const topTechnologies = Object.entries(techCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ name, count }));

    return {
      total,
      active,
      completed,
      progress,
      latestProjects,
      topTechnologies,
    };
  }, [projects]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Willkommen zurück, {user?.name || "Entwickler"}! 👋
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Hier ist deine Entwickler-Übersicht
          </p>
        </div>
        <button
          onClick={toggleDarkMode}
          className="p-3 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      {/* Statistik-Karten */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <div className="text-3xl mb-2">📊</div>
          <p className="text-sm text-gray-500 dark:text-gray-400">Gesamt</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {stats.total}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <div className="text-3xl mb-2">🔄</div>
          <p className="text-sm text-gray-500 dark:text-gray-400">Aktiv</p>
          <p className="text-2xl font-bold text-blue-600">{stats.active}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <div className="text-3xl mb-2">✅</div>
          <p className="text-sm text-gray-500 dark:text-gray-400">Fertig</p>
          <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <div className="text-3xl mb-2">📈</div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Fortschritt
          </p>
          <p className="text-2xl font-bold text-purple-600">
            {stats.progress}%
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div
              className="bg-purple-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${stats.progress}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Zwei Spalten Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Neueste Projekte */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
            Neueste Projekte
          </h2>
          {stats.latestProjects.length > 0 ? (
            <div className="space-y-3">
              {stats.latestProjects.map((project) => (
                <Link
                  key={project.id}
                  to="/projects"
                  className="block p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-semibold text-gray-800 dark:text-white">
                        {project.name}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {new Date(project.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        project.status === "completed"
                          ? "bg-green-100 text-green-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {project.status === "completed" ? "Fertig" : "Aktiv"}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 dark:text-gray-400 text-center py-4">
              Keine Projekte vorhanden
            </p>
          )}
        </div>

        {/* Top Technologien */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
            Meistgenutzte Technologien
          </h2>
          {stats.topTechnologies.length > 0 ? (
            <div className="space-y-3">
              {stats.topTechnologies.map((tech, index) => (
                <div key={tech.name} className="flex items-center gap-3">
                  <span className="text-sm font-medium w-24 text-gray-600 dark:text-gray-300">
                    {tech.name}
                  </span>
                  <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full"
                      style={{
                        width: `${Math.min(100, (tech.count / stats.total) * 100)}%`,
                      }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400 w-12 text-right">
                    {tech.count}x
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 dark:text-gray-400 text-center py-4">
              Keine Technologien erfasst
            </p>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
          Quick Actions
        </h2>
        <div className="flex flex-wrap gap-4">
          <Link
            to="/projects"
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            ➕ Neues Projekt
          </Link>
          <Link
            to="/snippets"
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
          >
            📝 Code Snippet
          </Link>
          <Link
            to="/notes"
            className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600"
          >
            📒 Notiz erstellen
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
