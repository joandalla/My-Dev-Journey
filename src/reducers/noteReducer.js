export const ACTIONS = {
  ADD_NOTE: 'ADD_NOTE',
  UPDATE_NOTE: 'UPDATE_NOTE',
  DELETE_NOTE: 'DELETE_NOTE',
  SET_FILTER: 'SET_FILTER',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
};

export const initialState = {
  notes: [],
  filteredNotes: [],
  filter: 'all', 
  isLoading: false,
  error: null,
};

const computeFiltered = (notes, filter) => {
  if (filter === 'all') return notes;
  if (filter === 'favorites') return notes.filter(n => n.isFavorite);
  return notes;
};

export function noteReducer(state = initialState, action) {
  switch (action.type) {
    case ACTIONS.ADD_NOTE: {
      const newNote = {
        ...action.payload,
        id: action.payload.id || Date.now() + Math.random(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isFavorite: action.payload.isFavorite || false,
      };
      const newNotes = [...state.notes, newNote];
      return {
        ...state,
        notes: newNotes,
        filteredNotes: computeFiltered(newNotes, state.filter),
      };
    }

    case ACTIONS.UPDATE_NOTE: {
      const newNotes = state.notes.map(n =>
        n.id === action.payload.id
          ? { ...n, ...action.payload, updatedAt: new Date().toISOString() }
          : n
      );
      return {
        ...state,
        notes: newNotes,
        filteredNotes: computeFiltered(newNotes, state.filter),
      };
    }

    case ACTIONS.DELETE_NOTE: {
      const newNotes = state.notes.filter(n => n.id !== action.payload);
      return {
        ...state,
        notes: newNotes,
        filteredNotes: computeFiltered(newNotes, state.filter),
      };
    }

    case ACTIONS.SET_FILTER:
      return {
        ...state,
        filter: action.payload,
        filteredNotes: computeFiltered(state.notes, action.payload),
      };

    case ACTIONS.SET_LOADING:
      return { ...state, isLoading: action.payload };

    case ACTIONS.SET_ERROR:
      return { ...state, error: action.payload };

    default:
      return state;
  }
}