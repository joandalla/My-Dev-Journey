import { describe, it, expect, beforeEach } from 'vitest';
import { snippetReducer, initialState, ACTIONS } from '../snippetReducer';

describe('snippetReducer', () => {
  let state;

  beforeEach(() => {
    state = initialState;
  });

  it('sollte den initialen State zurückgeben', () => {
    expect(snippetReducer(undefined, { type: 'UNKNOWN' })).toEqual(initialState);
  });

  describe('ADD_SNIPPET', () => {
    it('sollte ein neues Snippet hinzufügen', () => {
      const newSnippet = {
        title: 'Test Snippet',
        code: 'console.log("test")',
        language: 'JavaScript',
      };

      const newState = snippetReducer(state, {
        type: ACTIONS.ADD_SNIPPET,
        payload: newSnippet,
      });

      expect(newState.snippets.length).toBe(1);
      expect(newState.snippets[0].title).toBe('Test Snippet');
      expect(newState.snippets[0].id).toBeDefined();
      expect(newState.snippets[0].createdAt).toBeDefined();
      expect(newState.snippets[0].isFavorite).toBe(false);
      // filteredSnippets sollte auch aktualisiert werden
      expect(newState.filteredSnippets.length).toBe(1);
    });

    it('sollte mehrere Snippets hinzufügen', () => {
      const snippet1 = { title: 'S1', code: 'c1', language: 'JS' };
      const snippet2 = { title: 'S2', code: 'c2', language: 'TS' };

      let newState = snippetReducer(state, { type: ACTIONS.ADD_SNIPPET, payload: snippet1 });
      newState = snippetReducer(newState, { type: ACTIONS.ADD_SNIPPET, payload: snippet2 });

      expect(newState.snippets.length).toBe(2);
      expect(newState.filteredSnippets.length).toBe(2);
    });
  });

  describe('UPDATE_SNIPPET', () => {
    it('sollte ein bestehendes Snippet aktualisieren', () => {
      const addState = snippetReducer(state, {
        type: ACTIONS.ADD_SNIPPET,
        payload: { title: 'Original', code: 'test', language: 'JS' },
      });

      const snippetId = addState.snippets[0].id;

      const updatedState = snippetReducer(addState, {
        type: ACTIONS.UPDATE_SNIPPET,
        payload: { id: snippetId, title: 'Aktualisiert', isFavorite: true },
      });

      expect(updatedState.snippets[0].title).toBe('Aktualisiert');
      expect(updatedState.snippets[0].isFavorite).toBe(true);
      expect(updatedState.filteredSnippets[0].title).toBe('Aktualisiert');
    });

    it('sollte nichts ändern wenn ID nicht existiert', () => {
      const addState = snippetReducer(state, {
        type: ACTIONS.ADD_SNIPPET,
        payload: { title: 'Test', code: 'test', language: 'JS' },
      });

      const updatedState = snippetReducer(addState, {
        type: ACTIONS.UPDATE_SNIPPET,
        payload: { id: 999, title: 'Nicht vorhanden' },
      });

      expect(updatedState.snippets).toEqual(addState.snippets);
    });
  });

  describe('DELETE_SNIPPET', () => {
    it('sollte ein Snippet löschen', () => {
      let newState = snippetReducer(state, {
        type: ACTIONS.ADD_SNIPPET,
        payload: { id: 1, title: 'S1', code: 'c1', language: 'JS' },
      });
      newState = snippetReducer(newState, {
        type: ACTIONS.ADD_SNIPPET,
        payload: { id: 2, title: 'S2', code: 'c2', language: 'JS' },
      });

      expect(newState.snippets.length).toBe(2);

      const deletedState = snippetReducer(newState, {
        type: ACTIONS.DELETE_SNIPPET,
        payload: 1,
      });

      expect(deletedState.snippets.length).toBe(1);
      expect(deletedState.snippets[0].title).toBe('S2');
      expect(deletedState.filteredSnippets.length).toBe(1);
    });
  });

  describe('Filter-Funktionen', () => {
    beforeEach(() => {
      // Drei Test-Snippets mit verschiedenen Eigenschaften anlegen
      state = snippetReducer(state, {
        type: ACTIONS.ADD_SNIPPET,
        payload: { id: 1, title: 'JS Favorit', language: 'JavaScript', isFavorite: true, code: 'x' },
      });
      state = snippetReducer(state, {
        type: ACTIONS.ADD_SNIPPET,
        payload: { id: 2, title: 'TS normal', language: 'TypeScript', isFavorite: false, code: 'x' },
      });
      state = snippetReducer(state, {
        type: ACTIONS.ADD_SNIPPET,
        payload: { id: 3, title: 'JS normal', language: 'JavaScript', isFavorite: false, code: 'x' },
      });
    });

    it('SET_FILTER: sollte nach Favoriten filtern', () => {
      const newState = snippetReducer(state, {
        type: ACTIONS.SET_FILTER,
        payload: 'favorites',
      });

      expect(newState.filter).toBe('favorites');
      expect(newState.filteredSnippets.length).toBe(1); // Nur ID 1 ist Favorit
      expect(newState.filteredSnippets[0].title).toBe('JS Favorit');
    });

    it('SET_LANGUAGE_FILTER: sollte nach Sprache filtern', () => {
      const newState = snippetReducer(state, {
        type: ACTIONS.SET_LANGUAGE_FILTER,
        payload: 'JavaScript',
      });

      expect(newState.languageFilter).toBe('JavaScript');
      expect(newState.filteredSnippets.length).toBe(2); // ID 1 und 3
    });

    it('Kombination: Filter und Sprache', () => {
      let newState = snippetReducer(state, { type: ACTIONS.SET_FILTER, payload: 'favorites' });
      newState = snippetReducer(newState, { type: ACTIONS.SET_LANGUAGE_FILTER, payload: 'JavaScript' });

      expect(newState.filteredSnippets.length).toBe(1);
      expect(newState.filteredSnippets[0].title).toBe('JS Favorit');
    });
  });

  describe('SET_LOADING und SET_ERROR', () => {
    it('sollte Loading-State setzen', () => {
      const newState = snippetReducer(state, { type: ACTIONS.SET_LOADING, payload: true });
      expect(newState.isLoading).toBe(true);
    });

    it('sollte Error setzen', () => {
      const newState = snippetReducer(state, { type: ACTIONS.SET_ERROR, payload: 'Fehler' });
      expect(newState.error).toBe('Fehler');
    });
  });
});