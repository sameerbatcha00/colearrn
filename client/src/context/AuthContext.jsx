import { createContext, useCallback, useEffect, useState } from 'react';
import { authService } from '../services/authService';
import { studentService } from '../services/studentService';
import { clearStoredToken, getStoredToken, storeToken } from '../services/api';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authChecked, setAuthChecked] = useState(false);

  const logout = useCallback(() => {
    clearStoredToken();
    setStudent(null);
  }, []);

  const refreshProfile = useCallback(async () => {
    const token = getStoredToken();
    if (!token) {
      setStudent(null);
      return null;
    }
    try {
      const data = await studentService.getProfile();
      setStudent(data.student);
      return data.student;
    } catch (error) {
      if (error.status === 401) {
        logout();
      }
      return null;
    }
  }, [logout]);

  // Verify existing token on mount
  useEffect(() => {
    let active = true;

    const hydrateSession = async () => {
      const token = getStoredToken();
      if (!token) {
        if (active) {
          setLoading(false);
          setAuthChecked(true);
        }
        return;
      }

      try {
        const data = await authService.getMe();
        if (active) {
          setStudent(data.student);
        }
      } catch (error) {
        clearStoredToken();
        if (active) {
          setStudent(null);
        }
      } finally {
        if (active) {
          setLoading(false);
          setAuthChecked(true);
        }
      }
    };

    hydrateSession();

    const handleUnauthorized = () => {
      clearStoredToken();
      setStudent(null);
    };

    window.addEventListener('colearn:unauthorized', handleUnauthorized);
    return () => {
      active = false;
      window.removeEventListener('colearn:unauthorized', handleUnauthorized);
    };
  }, []);

  const login = useCallback(async ({ email, password, rememberMe }) => {
    const data = await authService.login({ email, password, rememberMe });
    storeToken(data.token, rememberMe);
    setStudent(data.student);
    return data;
  }, []);

  const register = useCallback(async (payload) => {
    const data = await authService.register(payload);
    storeToken(data.token, true);
    setStudent(data.student);
    return data;
  }, []);

  const updateStudentState = useCallback((nextStudent) => {
    setStudent(nextStudent);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        student,
        isAuthenticated: Boolean(student),
        loading,
        authChecked,
        login,
        register,
        logout,
        refreshProfile,
        updateStudentState,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
