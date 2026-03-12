import { useReducer, useEffect, useRef } from "react";
import {
  projectReducer,
  initialState,
  ACTIONS,
} from "../reducers/projectReducer";

const DEMO_PROJECTS = [
  {
    id: 1,
    name: "Elden Ring Wiki",
    description: "Interaktive Wiki für Elden Ring Bosse",
    status: "completed",
    createdAt: "2024-01-15",
    technologies: ["JavaScript", "HTML", "CSS"],
  },
  {
    id: 2,
    name: "Portfolio Website",
    description: "Mein persönliches Portfolio",
    status: "active",
    createdAt: "2024-03-10",
    technologies: ["React", "Tailwind", "Vite"],
  },
  {
    id: 3,
    name: "RAJO Dashboard",
    description: "Monitoring Dashboard mit MUI",
    status: "completed",
    createdAt: "2025-02-20",
    technologies: ["React", "MUI", "Recharts"],
  },
  {
    id: 4,
    name: "DevJourney App",
    description: "Meine Entwickler-Toolbox",
    status: "active",
    createdAt: "2026-03-12",
    technologies: ["React", "Tailwind", "Vitest"],
  },
];

export function useProjects() {
  const [state, dispatch] = useReducer(projectReducer, initialState);
  const loaded = useRef(false); // 👈 Flag, um doppeltes Laden zu verhindern

  useEffect(() => {
    if (loaded.current) return;
    loaded.current = true;

    dispatch({ type: ACTIONS.SET_LOADING, payload: true });
    setTimeout(() => {
      DEMO_PROJECTS.forEach((project) => {
        dispatch({ type: ACTIONS.ADD_PROJECT, payload: project });
      });
      dispatch({ type: ACTIONS.SET_LOADING, payload: false });
    }, 800);
  }, []);

  const addProject = (project) => {
    dispatch({ type: ACTIONS.ADD_PROJECT, payload: project });
  };

  const updateProject = (project) => {
    dispatch({ type: ACTIONS.UPDATE_PROJECT, payload: project });
  };

  const deleteProject = (id) => {
    dispatch({ type: ACTIONS.DELETE_PROJECT, payload: id });
  };

  const setFilter = (filter) => {
    dispatch({ type: ACTIONS.SET_FILTER, payload: filter });
  };

  const setSort = (sortBy) => {
    dispatch({ type: ACTIONS.SET_SORT, payload: sortBy });
  };

  return {
    projects: state.filteredProjects,
    allProjects: state.projects,
    filter: state.filter,
    sortBy: state.sortBy,
    isLoading: state.isLoading,
    error: state.error,
    addProject,
    updateProject,
    deleteProject,
    setFilter,
    setSort,
  };
}
