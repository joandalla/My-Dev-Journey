export const ACTIONS = {
  ADD_SNIPPET: 'ADD_SNIPPET',
  UPDATE_SNIPPET: 'UPDATE_SNIPPET',
  DELETE_SNIPPET: 'DELETE_SNIPPET',
  SET_FILTER: 'SET_FILTER',
  SET_LANGUAGE_FILTER: 'SET_LANGUAGE_FILTER',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR'
};

export const initialState = {
  snippets: [],
  filteredSnippets: [],
  filter: 'all',
  languageFilter: 'all',
  isLoading: false,
  error: null
};

// Hilfsfunktion für Filter
const applyFilters = (snippets, filter, languageFilter) => {
  let filtered = snippets;
  
  if (filter === 'favorites') {
    filtered = filtered.filter(s => s.isFavorite === true);
  }
  
  if (languageFilter !== 'all') {
    filtered = filtered.filter(s => s.language === languageFilter);
  }
  
  return filtered;
};

export function snippetReducer(state = initialState, action) {
  switch (action.type) {
    case ACTIONS.ADD_SNIPPET: {
      const newSnippet = {
        ...action.payload,
        id: action.payload.id || Date.now() + Math.random(),
        createdAt: new Date().toISOString(),
        isFavorite: action.payload.isFavorite || false
      };
      const newSnippets = [...state.snippets, newSnippet];
      return {
        ...state,
        snippets: newSnippets,
        filteredSnippets: applyFilters(newSnippets, state.filter, state.languageFilter)
      };
    }

    case ACTIONS.UPDATE_SNIPPET: {
      const newSnippets = state.snippets.map(s =>
        s.id === action.payload.id ? { ...s, ...action.payload } : s
      );
      return {
        ...state,
        snippets: newSnippets,
        filteredSnippets: applyFilters(newSnippets, state.filter, state.languageFilter)
      };
    }

    case ACTIONS.DELETE_SNIPPET: {
      const newSnippets = state.snippets.filter(s => s.id !== action.payload);
      return {
        ...state,
        snippets: newSnippets,
        filteredSnippets: applyFilters(newSnippets, state.filter, state.languageFilter)
      };
    }

    case ACTIONS.SET_FILTER:
      return {
        ...state,
        filter: action.payload,
        filteredSnippets: applyFilters(state.snippets, action.payload, state.languageFilter)
      };

    case ACTIONS.SET_LANGUAGE_FILTER:
      return {
        ...state,
        languageFilter: action.payload,
        filteredSnippets: applyFilters(state.snippets, state.filter, action.payload)
      };

    case ACTIONS.SET_LOADING:
      return { ...state, isLoading: action.payload };

    case ACTIONS.SET_ERROR:
      return { ...state, error: action.payload };

    default:
      return state;
  }
}