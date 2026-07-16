import { createContext, useState, useEffect } from "react";
import { authService } from "../services/authService";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [authState, setAuthState] = useState(() => {
    const saved = localStorage.getItem("activityhub_auth");
    return saved ? JSON.parse(saved) : null;
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (authState) {
      localStorage.setItem("activityhub_auth", JSON.stringify(authState));
    } else {
      localStorage.removeItem("activityhub_auth");
    }
  }, [authState]);

  const login = async (role, email, password) => {
    setLoading(true);
    setError(null);
    try {
      const data = await authService.login(role, email, password);
      setAuthState(data);
      return data;
    } catch (err) {
      setError(err.message || "Failed to sign in");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (role, userData) => {
    setLoading(true);
    setError(null);
    try {
      const data = await authService.register(role, userData);
      setAuthState(data);
      return data;
    } catch (err) {
      setError(err.message || "Failed to register");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setAuthState(null);
    setError(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user: authState?.user || null,
        role: authState?.role || null,
        isAuthenticated: !!authState,
        loading,
        error,
        setError,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
export default AuthContext;
