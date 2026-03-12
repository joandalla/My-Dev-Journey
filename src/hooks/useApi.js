import { useReducer, useCallback } from 'react';
import { apiReducer, initialState, ACTIONS } from '../reducers/apiReducer';

export function useApi() {
  const [state, dispatch] = useReducer(apiReducer, initialState);

  const setMethod = (method) => {
    dispatch({ type: ACTIONS.SET_METHOD, payload: method });
  };

  const setUrl = (url) => {
    dispatch({ type: ACTIONS.SET_URL, payload: url });
  };

  const setBody = (body) => {
    dispatch({ type: ACTIONS.SET_BODY, payload: body });
  };

  const setHeaders = (headers) => {
    dispatch({ type: ACTIONS.SET_HEADERS, payload: headers });
  };

  const addHeader = () => {
    const newHeaders = [...state.headers, { key: '', value: '' }];
    dispatch({ type: ACTIONS.SET_HEADERS, payload: newHeaders });
  };

  const removeHeader = (index) => {
    const newHeaders = state.headers.filter((_, i) => i !== index);
    dispatch({ type: ACTIONS.SET_HEADERS, payload: newHeaders });
  };

  const updateHeader = (index, field, value) => {
    const newHeaders = state.headers.map((h, i) =>
      i === index ? { ...h, [field]: value } : h
    );
    dispatch({ type: ACTIONS.SET_HEADERS, payload: newHeaders });
  };

  const sendRequest = useCallback(async () => {
    dispatch({ type: ACTIONS.SEND_REQUEST_START });

    try {
      const headers = {};
      state.headers.forEach(({ key, value }) => {
        if (key.trim()) headers[key.trim()] = value.trim();
      });

      const options = {
        method: state.method,
        headers,
      };

      if (state.method !== 'GET' && state.method !== 'HEAD') {
        options.body = state.body;
      }

      const response = await fetch(state.url, options);
      const data = await response.json();

      dispatch({
        type: ACTIONS.SEND_REQUEST_SUCCESS,
        payload: {
          data,
          status: response.status,
          statusText: response.statusText,
        },
      });

      dispatch({ type: ACTIONS.ADD_TO_HISTORY });
    } catch (error) {
      dispatch({
        type: ACTIONS.SEND_REQUEST_ERROR,
        payload: error.message,
      });
    }
  }, [state.method, state.url, state.body, state.headers]);

  const loadFromHistory = (entry) => {
    dispatch({ type: ACTIONS.LOAD_FROM_HISTORY, payload: entry });
  };

  const clearHistory = () => {
    dispatch({ type: ACTIONS.CLEAR_HISTORY });
  };

  return {
    ...state,
    setMethod,
    setUrl,
    setBody,
    setHeaders,
    addHeader,
    removeHeader,
    updateHeader,
    sendRequest,
    loadFromHistory,
    clearHistory,
  };
}