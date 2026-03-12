import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { authReducer, initialState, ACTIONS } from '../reducers/authReducer';

const AuthContext = createContext();

// Demo User (später durch echte API ersetzen)
const DEMO_USER = {
  email: 'demo@devjourney.de',
  password: 'demo123',
  name: 'Demo User'
};

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Beim Laden prüfen ob User im localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      dispatch({
        type: ACTIONS.LOGIN_SUCCESS,
        payload: JSON.parse(savedUser)
      });
    }
  }, []);

  const login = async (email, password) => {
    dispatch({ type: ACTIONS.LOGIN_START });

    // Simuliere API-Aufruf
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (email === DEMO_USER.email && password === DEMO_USER.password) {
      const user = { email: DEMO_USER.email, name: DEMO_USER.name };
      localStorage.setItem('user', JSON.stringify(user));
      dispatch({
        type: ACTIONS.LOGIN_SUCCESS,
        payload: user
      });
      return true;
    } else {
      dispatch({
        type: ACTIONS.LOGIN_ERROR,
        payload: 'Email oder Passwort falsch'
      });
      return false;
    }
  };

  const register = async (userData) => {
    dispatch({ type: ACTIONS.REGISTER_START });
    
    // Simuliere API-Aufruf
    await new Promise(resolve => setTimeout(resolve, 1000));

    // In echter App: User in DB speichern
    const user = { email: userData.email, name: userData.name };
    localStorage.setItem('user', JSON.stringify(user));
    dispatch({
      type: ACTIONS.REGISTER_SUCCESS,
      payload: user
    });
    return true;
  };

  const logout = () => {
    localStorage.removeItem('user');
    dispatch({ type: ACTIONS.LOGOUT });
  };

  const clearError = () => {
    dispatch({ type: ACTIONS.CLEAR_ERROR });
  };

  return (
    <AuthContext.Provider value={{
      user: state.user,
      isAuthenticated: state.isAuthenticated,
      isLoading: state.isLoading,
      error: state.error,
      login,
      register,
      logout,
      clearError
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};