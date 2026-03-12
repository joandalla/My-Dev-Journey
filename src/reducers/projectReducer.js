// Action Types
export const ACTIONS = {
  ADD_PROJECT: "ADD_PROJECT",
  UPDATE_PROJECT: "UPDATE_PROJECT",
  DELETE_PROJECT: "DELETE_PROJECT",
  SET_FILTER: "SET_FILTER",
  SET_SORT: "SET_SORT",
  SET_LOADING: "SET_LOADING",
  SET_ERROR: "SET_ERROR",
};

// Initial State
export const initialState = {
  projects: [],
  filteredProjects: [],
  filter: "all", // 'all', 'active', 'completed'
  sortBy: "date", // 'date', 'name', 'status'
  isLoading: false,
  error: null,
};

// Hilfsfunktion für Filter
const applyFilter = (projects, filter) => {
  if (filter === "all") return projects;
  if (filter === "active") return projects.filter((p) => p.status === "active");
  if (filter === "completed")
    return projects.filter((p) => p.status === "completed");
  return projects;
};

// Hilfsfunktion für Sortierung
const applySort = (projects, sortBy) => {
  const sorted = [...projects];
  if (sortBy === "date") {
    return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
  if (sortBy === "name") {
    return sorted.sort((a, b) => a.name.localeCompare(b.name));
  }
  if (sortBy === "status") {
    return sorted.sort((a, b) => a.status.localeCompare(b.status));
  }
  return sorted;
};

// Reducer
export function projectReducer(state = initialState, action) {
  let newProjects;

  switch (action.type) {
    case ACTIONS.ADD_PROJECT:
      // WICHTIG: Nur ID generieren wenn keine mitgeliefert wurde
      const newProject = {
        ...action.payload,
        id: action.payload.id || Date.now() + Math.random(),
      };
      newProjects = [...state.projects, newProject];
      return {
        ...state,
        projects: newProjects,
        filteredProjects: applySort(
          applyFilter(newProjects, state.filter),
          state.sortBy,
        ),
      };

    case ACTIONS.UPDATE_PROJECT:
      newProjects = state.projects.map((p) =>
        p.id === action.payload.id ? { ...p, ...action.payload } : p,
      );
      return {
        ...state,
        projects: newProjects,
        filteredProjects: applySort(
          applyFilter(newProjects, state.filter),
          state.sortBy,
        ),
      };

    case ACTIONS.DELETE_PROJECT:
      newProjects = state.projects.filter((p) => p.id !== action.payload);
      return {
        ...state,
        projects: newProjects,
        filteredProjects: applySort(
          applyFilter(newProjects, state.filter),
          state.sortBy,
        ),
      };

    case ACTIONS.SET_FILTER:
      return {
        ...state,
        filter: action.payload,
        filteredProjects: applySort(
          applyFilter(state.projects, action.payload),
          state.sortBy,
        ),
      };

    case ACTIONS.SET_SORT:
      return {
        ...state,
        sortBy: action.payload,
        filteredProjects: applySort(
          applyFilter(state.projects, state.filter),
          action.payload,
        ),
      };

    case ACTIONS.SET_LOADING:
      return { ...state, isLoading: action.payload };

    case ACTIONS.SET_ERROR:
      return { ...state, error: action.payload };

    default:
      return state;
  }
}
