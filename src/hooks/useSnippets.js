import { useReducer, useEffect } from "react";
import {
  snippetReducer,
  initialState,
  ACTIONS,
} from "../reducers/snippetReducer";

// Demo-Snippets
const DEMO_SNIPPETS = [
  {
    id: 1,
    title: "React useState Beispiel",
    description: "Einfaches Counter Beispiel",
    code: `const [count, setCount] = useState(0);\n\nreturn (\n  <div>\n    <p>Count: {count}</p>\n    <button onClick={() => setCount(count + 1)}>\n      +\n    </button>\n  </div>\n);`,
    language: "JavaScript",
    tags: ["react", "hooks", "beginners"],
    isFavorite: true,
    createdAt: "2024-01-15T10:00:00Z",
  },
  {
    id: 2,
    title: "useEffect Beispiel",
    description: "API Aufruf mit useEffect",
    code: `useEffect(() => {\n  fetch('https://api.example.com/data')\n    .then(res => res.json())\n    .then(data => setData(data));\n}, []);`,
    language: "JavaScript",
    tags: ["react", "hooks", "api"],
    isFavorite: false,
    createdAt: "2024-02-20T14:30:00Z",
  },
  {
    id: 3,
    title: "Tailwind Button",
    description: "Stylischer Button mit Tailwind",
    code: `<button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">\n  Klick mich\n</button>`,
    language: "CSS",
    tags: ["tailwind", "ui"],
    isFavorite: true,
    createdAt: "2024-03-10T09:15:00Z",
  },
];

export function useSnippets() {
  const [state, dispatch] = useReducer(snippetReducer, initialState);

  useEffect(() => {
    dispatch({ type: ACTIONS.SET_LOADING, payload: true });

    setTimeout(() => {
      if (state.snippets.length === 0) {
        DEMO_SNIPPETS.forEach((snippet) => {
          dispatch({ type: ACTIONS.ADD_SNIPPET, payload: snippet });
        });
      }
      dispatch({ type: ACTIONS.SET_LOADING, payload: false });
    }, 800);
  }, []);

  const addSnippet = (snippet) => {
    dispatch({ type: ACTIONS.ADD_SNIPPET, payload: snippet });
  };

  const updateSnippet = (snippet) => {
    dispatch({ type: ACTIONS.UPDATE_SNIPPET, payload: snippet });
  };

  const deleteSnippet = (id) => {
    if (window.confirm("Snippet wirklich löschen?")) {
      dispatch({ type: ACTIONS.DELETE_SNIPPET, payload: id });
    }
  };

  const toggleFavorite = (id) => {
    const snippet = state.snippets.find((s) => s.id === id);
    if (snippet) {
      dispatch({
        type: ACTIONS.UPDATE_SNIPPET,
        payload: { id, isFavorite: !snippet.isFavorite },
      });
    }
  };

  const setFilter = (filter) => {
    dispatch({ type: ACTIONS.SET_FILTER, payload: filter });
  };

  const setLanguageFilter = (language) => {
    dispatch({ type: ACTIONS.SET_LANGUAGE_FILTER, payload: language });
  };

  // Einzigartige Sprachen für Filter extrahieren
  const languages = ["all", ...new Set(state.snippets.map((s) => s.language))];

  return {
    snippets: state.filteredSnippets,
    allSnippets: state.snippets,
    languages,
    filter: state.filter,
    languageFilter: state.languageFilter,
    isLoading: state.isLoading,
    error: state.error,
    addSnippet,
    updateSnippet,
    deleteSnippet,
    toggleFavorite,
    setFilter,
    setLanguageFilter,
  };
}
