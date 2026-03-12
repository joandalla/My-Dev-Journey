import { describe, it, expect, beforeEach } from "vitest";
import { projectReducer, initialState, ACTIONS } from "../projectReducer";

describe("projectReducer", () => {
  let state;

  beforeEach(() => {
    state = initialState;
  });

  it("sollte den initialen State zurückgeben", () => {
    expect(projectReducer(undefined, { type: "UNKNOWN" })).toEqual(
      initialState,
    );
  });

  describe("ADD_PROJECT", () => {
    it("sollte ein neues Projekt hinzufügen", () => {
      const newProject = {
        name: "Test Projekt",
        description: "Test Beschreibung",
        status: "active",
        technologies: ["React", "Vitest"],
      };

      const newState = projectReducer(state, {
        type: ACTIONS.ADD_PROJECT,
        payload: newProject,
      });

      expect(newState.projects.length).toBe(1);
      expect(newState.projects[0].name).toBe("Test Projekt");
      expect(newState.projects[0].id).toBeDefined();
    });

    it("sollte mehrere Projekte hinzufügen", () => {
      const project1 = { name: "Projekt 1", status: "active" };
      const project2 = { name: "Projekt 2", status: "completed" };

      let newState = projectReducer(state, {
        type: ACTIONS.ADD_PROJECT,
        payload: project1,
      });

      newState = projectReducer(newState, {
        type: ACTIONS.ADD_PROJECT,
        payload: project2,
      });

      expect(newState.projects.length).toBe(2);
    });
  });

  describe("UPDATE_PROJECT", () => {
    it("sollte ein bestehendes Projekt aktualisieren", () => {
      // Erst ein Projekt hinzufügen
      const addState = projectReducer(state, {
        type: ACTIONS.ADD_PROJECT,
        payload: { name: "Original", status: "active" },
      });

      const projectId = addState.projects[0].id;

      // Dann aktualisieren
      const updatedState = projectReducer(addState, {
        type: ACTIONS.UPDATE_PROJECT,
        payload: { id: projectId, name: "Aktualisiert", status: "completed" },
      });

      expect(updatedState.projects[0].name).toBe("Aktualisiert");
      expect(updatedState.projects[0].status).toBe("completed");
    });

    it("sollte nichts ändern wenn ID nicht existiert", () => {
      const addState = projectReducer(state, {
        type: ACTIONS.ADD_PROJECT,
        payload: { name: "Test", status: "active" },
      });

      const updatedState = projectReducer(addState, {
        type: ACTIONS.UPDATE_PROJECT,
        payload: { id: 999, name: "Nicht vorhanden" },
      });

      expect(updatedState.projects).toEqual(addState.projects);
    });
  });

  describe("DELETE_PROJECT", () => {
    it("sollte ein Projekt löschen", () => {
      // Erst zwei Projekte mit manuellen IDs (nicht auf Date.now() verlassen)
      let newState = projectReducer(state, {
        type: ACTIONS.ADD_PROJECT,
        payload: { id: 1, name: "Projekt 1", status: "active" },
      });

      newState = projectReducer(newState, {
        type: ACTIONS.ADD_PROJECT,
        payload: { id: 2, name: "Projekt 2", status: "active" },
      });

      expect(newState.projects.length).toBe(2);
      expect(newState.projects[0].id).toBe(1);
      expect(newState.projects[1].id).toBe(2);

      // Projekt 1 löschen
      const deletedState = projectReducer(newState, {
        type: ACTIONS.DELETE_PROJECT,
        payload: 1,
      });

      expect(deletedState.projects.length).toBe(1);
      expect(deletedState.projects[0].name).toBe("Projekt 2");
      expect(deletedState.projects[0].id).toBe(2);
    });
  });

  describe("SET_FILTER", () => {
    it("sollte den Filter ändern", () => {
      const newState = projectReducer(state, {
        type: ACTIONS.SET_FILTER,
        payload: "active",
      });

      expect(newState.filter).toBe("active");
    });
  });

  describe("SET_SORT", () => {
    it("sollte die Sortierung ändern", () => {
      const newState = projectReducer(state, {
        type: ACTIONS.SET_SORT,
        payload: "name",
      });

      expect(newState.sortBy).toBe("name");
    });
  });
});
