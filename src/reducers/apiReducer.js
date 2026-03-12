export const ACTIONS = {
  SET_METHOD: 'SET_METHOD',
  SET_URL: 'SET_URL',
  SET_BODY: 'SET_BODY',
  SET_HEADERS: 'SET_HEADERS',
  SEND_REQUEST_START: 'SEND_REQUEST_START',
  SEND_REQUEST_SUCCESS: 'SEND_REQUEST_SUCCESS',
  SEND_REQUEST_ERROR: 'SEND_REQUEST_ERROR',
  ADD_TO_HISTORY: 'ADD_TO_HISTORY',
  CLEAR_HISTORY: 'CLEAR_HISTORY',
  LOAD_FROM_HISTORY: 'LOAD_FROM_HISTORY',
};

export const initialState = {
  method: 'GET',
  url: 'https://jsonplaceholder.typicode.com/posts/1',
  body: '',
  headers: [{ key: 'Content-Type', value: 'application/json' }],
  response: null,
  status: null,
  statusText: '',
  isLoading: false,
  error: null,
  history: [],
};

function parseHeaders(headersArray) {
  const headers = {};
  headersArray.forEach(({ key, value }) => {
    if (key.trim()) headers[key.trim()] = value.trim();
  });
  return headers;
}

export function apiReducer(state = initialState, action) {
  switch (action.type) {
    case ACTIONS.SET_METHOD:
      return { ...state, method: action.payload };

    case ACTIONS.SET_URL:
      return { ...state, url: action.payload };

    case ACTIONS.SET_BODY:
      return { ...state, body: action.payload };

    case ACTIONS.SET_HEADERS:
      return { ...state, headers: action.payload };

    case ACTIONS.SEND_REQUEST_START:
      return { ...state, isLoading: true, error: null };

    case ACTIONS.SEND_REQUEST_SUCCESS:
      return {
        ...state,
        isLoading: false,
        response: action.payload.data,
        status: action.payload.status,
        statusText: action.payload.statusText,
      };

    case ACTIONS.SEND_REQUEST_ERROR:
      return {
        ...state,
        isLoading: false,
        error: action.payload,
        response: null,
        status: null,
      };

    case ACTIONS.ADD_TO_HISTORY: {
      const newEntry = {
        id: Date.now(),
        method: state.method,
        url: state.url,
        body: state.body,
        timestamp: new Date().toISOString(),
      };
      // Maximal 10 Einträge im Verlauf
      const newHistory = [newEntry, ...state.history].slice(0, 10);
      return { ...state, history: newHistory };
    }

    case ACTIONS.CLEAR_HISTORY:
      return { ...state, history: [] };

    case ACTIONS.LOAD_FROM_HISTORY:
      return {
        ...state,
        method: action.payload.method,
        url: action.payload.url,
        body: action.payload.body || '',
      };

    default:
      return state;
  }
}