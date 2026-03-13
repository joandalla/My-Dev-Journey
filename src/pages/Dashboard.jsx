import React, { useMemo, useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { useProjects } from "../hooks/useProjects";
import { useSnippets } from "../hooks/useSnippets";
import { useNotes } from "../hooks/useNotes";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Dashboard() {
  const { darkMode, toggleDarkMode } = useTheme();
  const { user } = useAuth();
  const { projects, isLoading: projectsLoading } = useProjects();
  const { snippets, isLoading: snippetsLoading } = useSnippets();
  const { notes, isLoading: notesLoading } = useNotes();

  const [chartReady, setChartReady] = useState(false);
  const chartContainerRef = useRef(null);

  useEffect(() => {
    // Wir warten, bis der Container tatsächlich eine Größe hat
    if (!chartContainerRef.current) return;

    const checkSize = () => {
      if (chartContainerRef.current) {
        const { width, height } =
          chartContainerRef.current.getBoundingClientRect();
        if (width > 0 && height > 0) {
          setChartReady(true);
          return true;
        }
      }
      return false;
    };

    // Sofort prüfen
    if (checkSize()) return;

    // Falls nicht, ResizeObserver verwenden
    const observer = new ResizeObserver(() => {
      checkSize() && observer.disconnect();
    });
    observer.observe(chartContainerRef.current);

    // Fallback: nach 1000 ms trotzdem aktivieren
    const timeout = setTimeout(() => {
      setChartReady(true);
      observer.disconnect();
    }, 1000);

    return () => {
      observer.disconnect();
      clearTimeout(timeout);
    };
  }, []);

  // Statistiken (useMemo) – bleibt gleich
  const stats = useMemo(() => {
    console.log("📊 Statistiken neu berechnet");
    const totalProjects = projects.length;
    const activeProjects = projects.filter((p) => p.status === "active").length;
    const completedProjects = projects.filter(
      (p) => p.status === "completed",
    ).length;
    const totalSnippets = snippets.length;
    const totalNotes = notes.length;
    const favoriteSnippets = snippets.filter((s) => s.isFavorite).length;
    const favoriteNotes = notes.filter((n) => n.isFavorite).length;

    const progress =
      totalProjects > 0
        ? Math.round((completedProjects / totalProjects) * 100)
        : 0;

    const latestProjects = [...projects]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 3);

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
      totalProjects,
      activeProjects,
      completedProjects,
      totalSnippets,
      totalNotes,
      favoriteSnippets,
      favoriteNotes,
      progress,
      latestProjects,
      topTechnologies,
    };
  }, [projects, snippets, notes]);

  // Aktivitätsdaten (letzte 7 Tage)
  const activityData = useMemo(() => {
    const last7Days = [...Array(7)]
      .map((_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - i);
        return date.toISOString().split("T")[0];
      })
      .reverse();

    return last7Days.map((date) => {
      const projectsCount = projects.filter((p) =>
        p.createdAt?.startsWith(date),
      ).length;
      const snippetsCount = snippets.filter((s) =>
        s.createdAt?.startsWith(date),
      ).length;
      const notesCount = notes.filter((n) =>
        n.createdAt?.startsWith(date),
      ).length;

      return {
        date: new Date(date).toLocaleDateString("de-DE", { weekday: "short" }),
        Projekte: projectsCount,
        Snippets: snippetsCount,
        Notizen: notesCount,
        Gesamt: projectsCount + snippetsCount + notesCount,
      };
    });
  }, [projects, snippets, notes]);

  const isLoading = projectsLoading || snippetsLoading || notesLoading;

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <div className="text-3xl mb-2">📊</div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Projekte gesamt
          </p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {stats.totalProjects}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <div className="text-3xl mb-2">📝</div>
          <p className="text-sm text-gray-500 dark:text-gray-400">Snippets</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {stats.totalSnippets}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <div className="text-3xl mb-2">📒</div>
          <p className="text-sm text-gray-500 dark:text-gray-400">Notizen</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {stats.totalNotes}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <div className="text-3xl mb-2">📈</div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Projektfortschritt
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

      {/* Zweite Reihe: Status-Karten */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Aktive Projekte
          </p>
          <p className="text-2xl font-bold text-blue-600">
            {stats.activeProjects}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Favorisierte Snippets
          </p>
          <p className="text-2xl font-bold text-yellow-600">
            {stats.favoriteSnippets}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Favorisierte Notizen
          </p>
          <p className="text-2xl font-bold text-yellow-600">
            {stats.favoriteNotes}
          </p>
        </div>
      </div>

      {/* Aktivitätsdiagramm – mit extra stabiler Bedingung */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
          📊 Aktivitäten (letzte 7 Tage)
        </h2>

        <div
          ref={chartContainerRef}
          className="w-full"
          style={{ height: "400px", minHeight: "400px" }}
        >
          {chartReady ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={activityData}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="Projekte" fill="#3b82f6" />
                <Bar dataKey="Snippets" fill="#10b981" />
                <Bar dataKey="Notizen" fill="#f59e0b" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full w-full flex items-center justify-center bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="animate-pulse text-gray-400">
                Lade Diagramm...
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Neueste Projekte und Top Technologien */}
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
                        width: `${Math.min(100, (tech.count / stats.totalProjects) * 100)}%`,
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
