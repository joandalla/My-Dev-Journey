import { useReducer, useEffect, useCallback } from 'react';
import { noteReducer, initialState, ACTIONS } from '../reducers/noteReducer';
import { useLocalStorage } from './useLocalStorage';

// Demo-Notizen (nur für den ersten Start)
const DEMO_NOTES = [
  {
    id: 1,
    title: 'Willkommen bei DevJourney',
    content: '# DevJourney Notizen\n\nDies ist dein persönlicher Notizbereich. Du kannst **Markdown** verwenden, um deine Notizen zu formatieren.\n\n- [x] Projektmanagement\n- [ ] Code-Snippets\n- [ ] Notizen mit Markdown',
    isFavorite: true,
    createdAt: '2024-01-15T10:00:00Z',
  },
  {
    id: 2,
    title: 'React Hooks Cheatsheet',
    content: '## Wichtige Hooks\n\n- `useState` – für lokalen State\n- `useEffect` – für Seiteneffekte\n- `useContext` – für globalen State\n- `useReducer` – für komplexe State-Logik\n\n```jsx\nconst [state, dispatch] = useReducer(reducer, initialState);\n```',
    isFavorite: true,
    createdAt: '2024-02-20T14:30:00Z',
  },
  {
    id: 3,
    title: 'Projekt-Ideen',
    content: '- Portfolio mit React\n- E-Commerce Dashboard\n- Task Management App\n- **DevJourney** – Meine Entwickler-Toolbox',
    isFavorite: false,
    createdAt: '2024-03-10T09:15:00Z',
  },
];

export function useNotes() {
  // LocalStorage für persistente Speicherung
  const [savedNotes, setSavedNotes] = useLocalStorage('notes', []);
  
  // Reducer State initialisieren
  const [state, dispatch] = useReducer(noteReducer, {
    ...initialState,
    notes: savedNotes.length > 0 ? savedNotes : [],
  });

  // Bei Änderungen in LocalStorage speichern
  useEffect(() => {
    if (state.notes.length > 0) {
      setSavedNotes(state.notes);
    }
  }, [state.notes, setSavedNotes]);

  // Demo-Daten laden, wenn keine gespeicherten Notizen vorhanden
  useEffect(() => {
    const loadDemoData = async () => {
      if (savedNotes.length === 0 && state.notes.length === 0) {
        dispatch({ type: ACTIONS.SET_LOADING, payload: true });
        
        await new Promise(resolve => setTimeout(resolve, 800));
        
        DEMO_NOTES.forEach(note => {
          dispatch({ type: ACTIONS.ADD_NOTE, payload: note });
        });
        
        dispatch({ type: ACTIONS.SET_LOADING, payload: false });
      }
    };

    loadDemoData();
  }, []);

  // Notiz hinzufügen
  const addNote = useCallback((note) => {
    dispatch({ type: ACTIONS.ADD_NOTE, payload: note });
  }, []);

  // Notiz aktualisieren
  const updateNote = useCallback((note) => {
    dispatch({ type: ACTIONS.UPDATE_NOTE, payload: note });
  }, []);

  // Notiz löschen
  const deleteNote = useCallback((id) => {
    if (window.confirm('Notiz wirklich löschen?')) {
      dispatch({ type: ACTIONS.DELETE_NOTE, payload: id });
    }
  }, []);

  // Favorit-Status togglen
  const toggleFavorite = useCallback((id) => {
    const note = state.notes.find(n => n.id === id);
    if (note) {
      dispatch({
        type: ACTIONS.UPDATE_NOTE,
        payload: { id, isFavorite: !note.isFavorite }
      });
    }
  }, [state.notes]);

  // Filter setzen (Alle/Favoriten)
  const setFilter = useCallback((filter) => {
    dispatch({ type: ACTIONS.SET_FILTER, payload: filter });
  }, []);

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