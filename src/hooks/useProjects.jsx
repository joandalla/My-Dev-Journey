import { useReducer, useEffect, useCallback } from 'react';
import { projectReducer, initialState, ACTIONS } from '../reducers/projectReducer';
import { useLocalStorage } from './useLocalStorage';

// Demo-Projekte (nur für den ersten Start)
const DEMO_PROJECTS = [
  {
    id: 1,
    name: 'Elden Ring Wiki',
    description: 'Interaktive Wiki für Elden Ring Bosse',
    status: 'completed',
    createdAt: '2024-01-15T10:00:00Z',
    technologies: ['JavaScript', 'HTML', 'CSS']
  },
  {
    id: 2,
    name: 'Portfolio Website',
    description: 'Mein persönliches Portfolio',
    status: 'active',
    createdAt: '2024-03-10T14:30:00Z',
    technologies: ['React', 'Tailwind', 'Vite']
  },
  {
    id: 3,
    name: 'RAJO Dashboard',
    description: 'Monitoring Dashboard mit MUI',
    status: 'completed',
    createdAt: '2025-02-20T09:15:00Z',
    technologies: ['React', 'MUI', 'Recharts']
  },
  {
    id: 4,
    name: 'DevJourney App',
    description: 'Meine Entwickler-Toolbox',
    status: 'active',
    createdAt: '2026-03-12T08:00:00Z',
    technologies: ['React', 'Tailwind', 'Vitest']
  }
];

export function useProjects() {
  // LocalStorage für persistente Speicherung
  const [savedProjects, setSavedProjects] = useLocalStorage('projects', []);
  
  // Reducer State initialisieren
  const [state, dispatch] = useReducer(projectReducer, {
    ...initialState,
    projects: savedProjects.length > 0 ? savedProjects : [],
  });

  // Bei Änderungen in LocalStorage speichern
  useEffect(() => {
    if (state.projects.length > 0) {
      setSavedProjects(state.projects);
    }
  }, [state.projects, setSavedProjects]);

  // Demo-Daten laden, wenn keine gespeicherten Projekte vorhanden
  useEffect(() => {
    const loadDemoData = async () => {
      if (savedProjects.length === 0 && state.projects.length === 0) {
        dispatch({ type: ACTIONS.SET_LOADING, payload: true });
        
        await new Promise(resolve => setTimeout(resolve, 800));
        
        DEMO_PROJECTS.forEach(project => {
          dispatch({ type: ACTIONS.ADD_PROJECT, payload: project });
        });
        
        dispatch({ type: ACTIONS.SET_LOADING, payload: false });
      }
    };

    loadDemoData();
  }, []);

  // Projekt hinzufügen
  const addProject = useCallback((project) => {
    dispatch({ type: ACTIONS.ADD_PROJECT, payload: project });
  }, []);

  // Projekt aktualisieren
  const updateProject = useCallback((project) => {
    dispatch({ type: ACTIONS.UPDATE_PROJECT, payload: project });
  }, []);

  // Projekt löschen
  const deleteProject = useCallback((id) => {
    if (window.confirm('Projekt wirklich löschen?')) {
      dispatch({ type: ACTIONS.DELETE_PROJECT, payload: id });
    }
  }, []);

  // Filter setzen (alle/aktiv/fertig)
  const setFilter = useCallback((filter) => {
    dispatch({ type: ACTIONS.SET_FILTER, payload: filter });
  }, []);

  // Sortierung setzen
  const setSort = useCallback((sortBy) => {
    dispatch({ type: ACTIONS.SET_SORT, payload: sortBy });
  }, []);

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
    setSort
  };
}