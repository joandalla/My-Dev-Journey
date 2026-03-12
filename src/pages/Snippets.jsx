import React, { useState } from "react";
import { useSnippets } from "../hooks/useSnippets";
import SyntaxHighlighter from "react-syntax-highlighter";
import { vs2015 } from "react-syntax-highlighter/dist/esm/styles/hljs";

function Snippets() {
  const {
    snippets,
    languages,
    filter,
    languageFilter,
    isLoading,
    addSnippet,
    updateSnippet,
    deleteSnippet,
    toggleFavorite,
    setFilter,
    setLanguageFilter,
  } = useSnippets();

  const [showForm, setShowForm] = useState(false);
  const [editingSnippet, setEditingSnippet] = useState(null);
  const [selectedSnippet, setSelectedSnippet] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    code: "",
    language: "JavaScript",
    tags: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const snippetData = {
      ...formData,
      tags: formData.tags
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t),
    };

    if (editingSnippet) {
      updateSnippet({ ...snippetData, id: editingSnippet.id });
    } else {
      addSnippet(snippetData);
    }

    setShowForm(false);
    setEditingSnippet(null);
    setFormData({
      title: "",
      description: "",
      code: "",
      language: "JavaScript",
      tags: "",
    });
  };

  const handleEdit = (snippet) => {
    setEditingSnippet(snippet);
    setFormData({
      title: snippet.title,
      description: snippet.description || "",
      code: snippet.code,
      language: snippet.language,
      tags: snippet.tags?.join(", ") || "",
    });
    setShowForm(true);
    setSelectedSnippet(null);
  };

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
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Code-Snippets
        </h1>
        <button
          onClick={() => setShowForm(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          + Neues Snippet
        </button>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-4 bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
        <div className="flex-1 min-w-50">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Filter
          </label>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          >
            <option value="all">Alle Snippets</option>
            <option value="favorites">⭐ Favoriten</option>
          </select>
        </div>

        <div className="flex-1 min-w-50">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Sprache
          </label>
          <select
            value={languageFilter}
            onChange={(e) => setLanguageFilter(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          >
            {languages.map((lang) => (
              <option key={lang} value={lang}>
                {lang === "all" ? "Alle Sprachen" : lang}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Modal für neues/bearbeiten Snippet */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
              {editingSnippet ? "Snippet bearbeiten" : "Neues Snippet"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Titel *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Beschreibung
                </label>
                <input
                  type="text"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Code *
                </label>
                <textarea
                  name="code"
                  value={formData.code}
                  onChange={handleInputChange}
                  required
                  rows="8"
                  className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white font-mono text-sm"
                  placeholder="// Dein Code hier..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Sprache
                  </label>
                  <select
                    name="language"
                    value={formData.language}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  >
                    <option value="JavaScript">JavaScript</option>
                    <option value="TypeScript">TypeScript</option>
                    <option value="HTML">HTML</option>
                    <option value="CSS">CSS</option>
                    <option value="Python">Python</option>
                    <option value="Java">Java</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Tags (komma-getrennt)
                  </label>
                  <input
                    type="text"
                    name="tags"
                    value={formData.tags}
                    onChange={handleInputChange}
                    placeholder="react, hooks, api"
                    className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  {editingSnippet ? "Aktualisieren" : "Erstellen"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingSnippet(null);
                    setFormData({
                      title: "",
                      description: "",
                      code: "",
                      language: "JavaScript",
                      tags: "",
                    });
                  }}
                  className="flex-1 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
                >
                  Abbrechen
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Snippet Liste */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {snippets.length === 0 ? (
          <p className="text-center text-gray-500 dark:text-gray-400 py-8 col-span-2">
            Keine Snippets gefunden.
          </p>
        ) : (
          snippets.map((snippet) => (
            <div
              key={snippet.id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-md transition-shadow overflow-hidden"
            >
              {/* Header */}
              <div className="p-4 border-b dark:border-gray-700">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                      {snippet.title}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      {snippet.description}
                    </p>
                  </div>
                  <button
                    onClick={() => toggleFavorite(snippet.id)}
                    className="text-2xl hover:scale-110 transition-transform"
                  >
                    {snippet.isFavorite ? "⭐" : "☆"}
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 mt-3">
                  <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-full">
                    {snippet.language}
                  </span>
                  {snippet.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Code Preview */}
              <div className="p-4 bg-gray-900">
                <SyntaxHighlighter
                  language={snippet.language.toLowerCase()}
                  style={vs2015}
                  customStyle={{ background: "transparent", padding: 0 }}
                >
                  {snippet.code.length > 150
                    ? snippet.code.substring(0, 150) + "..."
                    : snippet.code}
                </SyntaxHighlighter>
              </div>

              {/* Footer */}
              <div className="p-3 bg-gray-50 dark:bg-gray-700 flex justify-end gap-2">
                <button
                  onClick={() =>
                    setSelectedSnippet(
                      selectedSnippet?.id === snippet.id ? null : snippet,
                    )
                  }
                  className="px-3 py-1 text-sm text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded"
                >
                  {selectedSnippet?.id === snippet.id ? "Weniger" : "Mehr"}
                </button>
                <button
                  onClick={() => handleEdit(snippet)}
                  className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600 rounded"
                >
                  ✏️
                </button>
                <button
                  onClick={() => deleteSnippet(snippet.id)}
                  className="px-3 py-1 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded"
                >
                  🗑️
                </button>
              </div>

              {/* Vollständiger Code (wenn ausgeklappt) */}
              {selectedSnippet?.id === snippet.id && (
                <div className="p-4 border-t dark:border-gray-700 bg-gray-900">
                  <SyntaxHighlighter
                    language={snippet.language.toLowerCase()}
                    style={vs2015}
                  >
                    {snippet.code}
                  </SyntaxHighlighter>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Snippets;
