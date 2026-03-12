export const ACTIONS = {
  ADD_SNIPPET: 'ADD_SNIPPET',
  UPDATE_SNIPPET: 'UPDATE_SNIPPET',
  DELETE_SNIPPET: 'DELETE_SNIPPET',
  SET_FILTER: 'SET_FILTER',
  SET_LANGUAGE_FILTER: 'SET_LANGUAGE_FILTER',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
};

export const initialState = {
  snippets: [],
  filteredSnippets: [],
  filter: 'all',
  languageFilter: 'all',
  isLoading: false,
  error: null,
};

// Hilfsfunktion, die immer die gefilterte Liste neu berechnet
const computeFiltered = (snippets, filter, languageFilter) => {
  return snippets.filter((s) => {
    const matchesFilter = filter === 'all' || (filter === 'favorites' && s.isFavorite);
    const matchesLanguage = languageFilter === 'all' || s.language === languageFilter;
    return matchesFilter && matchesLanguage;
  });
};

export function snippetReducer(state = initialState, action) {
  let newSnippets;
  let newFiltered;

  switch (action.type) {
    case ACTIONS.ADD_SNIPPET: {
      const newSnippet = {
        ...action.payload,
        id: action.payload.id || Date.now() + Math.random(),
        createdAt: new Date().toISOString(),
        isFavorite: action.payload.isFavorite || false,
      };
      newSnippets = [...state.snippets, newSnippet];
      newFiltered = computeFiltered(newSnippets, state.filter, state.languageFilter);
      return { ...state, snippets: newSnippets, filteredSnippets: newFiltered };
    }

    case ACTIONS.UPDATE_SNIPPET: {
      newSnippets = state.snippets.map((s) =>
        s.id === action.payload.id ? { ...s, ...action.payload } : s
      );
      newFiltered = computeFiltered(newSnippets, state.filter, state.languageFilter);
      return { ...state, snippets: newSnippets, filteredSnippets: newFiltered };
    }

    case ACTIONS.DELETE_SNIPPET: {
      newSnippets = state.snippets.filter((s) => s.id !== action.payload);
      newFiltered = computeFiltered(newSnippets, state.filter, state.languageFilter);
      return { ...state, snippets: newSnippets, filteredSnippets: newFiltered };
    }

    case ACTIONS.SET_FILTER:
      newFiltered = computeFiltered(state.snippets, action.payload, state.languageFilter);
      return { ...state, filter: action.payload, filteredSnippets: newFiltered };

    case ACTIONS.SET_LANGUAGE_FILTER:
      newFiltered = computeFiltered(state.snippets, state.filter, action.payload);
      return { ...state, languageFilter: action.payload, filteredSnippets: newFiltered };

    case ACTIONS.SET_LOADING:
      return { ...state, isLoading: action.payload };

    case ACTIONS.SET_ERROR:
      return { ...state, error: action.payload };

    default:
      return state;
  }
}