import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import { useNotes } from "../hooks/useNotes";

function Notes() {
  const {
    notes,
    filter,
    isLoading,
    addNote,
    updateNote,
    deleteNote,
    toggleFavorite,
    setFilter,
  } = useNotes();

  const [showForm, setShowForm] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    content: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const noteData = {
      ...formData,
    };

    if (editingNote) {
      updateNote({ ...noteData, id: editingNote.id });
    } else {
      addNote(noteData);
    }

    setShowForm(false);
    setEditingNote(null);
    setFormData({ title: "", content: "" });
  };

  const handleEdit = (note) => {
    setEditingNote(note);
    setFormData({
      title: note.title,
      content: note.content,
    });
    setShowForm(true);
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
          Notizen
        </h1>
        <button
          onClick={() => setShowForm(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          + Neue Notiz
        </button>
      </div>

      {/* Filter */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
        <div className="flex gap-4">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === "all"
                ? "bg-blue-500 text-white"
                : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600"
            }`}
          >
            Alle
          </button>
          <button
            onClick={() => setFilter("favorites")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === "favorites"
                ? "bg-blue-500 text-white"
                : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600"
            }`}
          >
            ⭐ Favoriten
          </button>
        </div>
      </div>

      {/* Modal für neue/bearbeiten Notiz */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
              {editingNote ? "Notiz bearbeiten" : "Neue Notiz"}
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
                  Inhalt (Markdown) *
                </label>
                <textarea
                  name="content"
                  value={formData.content}
                  onChange={handleInputChange}
                  required
                  rows="10"
                  className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white font-mono text-sm"
                  placeholder="# Überschrift\n\nText mit **Markdown**..."
                />
              </div>

              {/* Vorschau */}
              {formData.content && (
                <div className="border rounded-lg p-4 bg-gray-50 dark:bg-gray-700">
                  <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Vorschau:
                  </h3>
                  <div className="prose dark:prose-invert max-w-none">
                    <ReactMarkdown>{formData.content}</ReactMarkdown>
                  </div>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  {editingNote ? "Aktualisieren" : "Erstellen"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingNote(null);
                    setFormData({ title: "", content: "" });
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

      {/* Notizen Liste */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {notes.length === 0 ? (
          <p className="text-center text-gray-500 dark:text-gray-400 py-8 col-span-2">
            Keine Notizen gefunden.
          </p>
        ) : (
          notes.map((note) => (
            <div
              key={note.id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-md transition-shadow overflow-hidden"
            >
              {/* Header */}
              <div className="p-4 border-b dark:border-gray-700">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                    {note.title}
                  </h3>
                  <button
                    onClick={() => toggleFavorite(note.id)}
                    className="text-2xl hover:scale-110 transition-transform"
                  >
                    {note.isFavorite ? "⭐" : "☆"}
                  </button>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {new Date(
                    note.updatedAt || note.createdAt,
                  ).toLocaleDateString()}
                </p>
              </div>

              {/* Content Preview */}
              <div className="p-4 max-h-48 overflow-y-auto prose dark:prose-invert prose-sm">
                <ReactMarkdown>
                  {note.content.slice(0, 200) +
                    (note.content.length > 200 ? "..." : "")}
                </ReactMarkdown>
              </div>

              {/* Footer */}
              <div className="p-3 bg-gray-50 dark:bg-gray-700 flex justify-end gap-2">
                <button
                  onClick={() => handleEdit(note)}
                  className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600 rounded"
                >
                  ✏️ Bearbeiten
                </button>
                <button
                  onClick={() => deleteNote(note.id)}
                  className="px-3 py-1 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded"
                >
                  🗑️ Löschen
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Notes;
