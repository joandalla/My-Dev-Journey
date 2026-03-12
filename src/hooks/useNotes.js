import { useReducer, useEffect, useRef } from "react";
import { noteReducer, initialState, ACTIONS } from "../reducers/noteReducer";

const DEMO_NOTES = [
  { id: 1, title: "Willkommen", content: "# Hallo", isFavorite: true },
  { id: 2, title: "React Hooks", content: "## useState", isFavorite: true },
  { id: 3, title: "Projekt-Ideen", content: "- DevJourney", isFavorite: false },
];

export function useNotes() {
  const [state, dispatch] = useReducer(noteReducer, initialState);
  const loaded = useRef(false);

  useEffect(() => {
    if (loaded.current) return;
    loaded.current = true;

    dispatch({ type: ACTIONS.SET_LOADING, payload: true });
    setTimeout(() => {
      DEMO_NOTES.forEach((note) => {
        dispatch({ type: ACTIONS.ADD_NOTE, payload: note });
      });
      dispatch({ type: ACTIONS.SET_LOADING, payload: false });
    }, 800);
  }, []);

  const addNote = (note) => {
    dispatch({ type: ACTIONS.ADD_NOTE, payload: note });
  };

  const updateNote = (note) => {
    dispatch({ type: ACTIONS.UPDATE_NOTE, payload: note });
  };

  const deleteNote = (id) => {
    if (window.confirm("Notiz wirklich löschen?")) {
      dispatch({ type: ACTIONS.DELETE_NOTE, payload: id });
    }
  };

  const toggleFavorite = (id) => {
    const note = state.notes.find((n) => n.id === id);
    if (note) {
      dispatch({
        type: ACTIONS.UPDATE_NOTE,
        payload: { id, isFavorite: !note.isFavorite },
      });
    }
  };

  const setFilter = (filter) => {
    dispatch({ type: ACTIONS.SET_FILTER, payload: filter });
  };

  return {
    notes: state.filteredNotes,
    allNotes: state.notes,
    filter: state.filter,
    isLoading: state.isLoading,
    error: state.error,
    addNote,
    updateNote,
    deleteNote,
    toggleFavorite,
    setFilter,
  };
}
