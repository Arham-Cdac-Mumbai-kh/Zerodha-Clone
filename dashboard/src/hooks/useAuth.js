import { createContext, useContext, useCallback, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => window.localStorage.getItem("token"));
  const navigate = useNavigate();

  const login = useCallback(
    (newToken) => {
      if (!newToken) {
        console.debug("[auth] Login skipped: token missing from response");
        return;
      }

      window.localStorage.setItem("token", newToken);
      window.localStorage.removeItem("user");
      setToken(newToken);
      console.debug("[auth] JWT saved to localStorage");
      navigate("/", { replace: true });
    },
    [navigate]
  );

  const logout = useCallback(() => {
    window.localStorage.removeItem("token");
    window.localStorage.removeItem("user");
    setToken(null);
    console.debug("[auth] Logged out");
    navigate("/login", { replace: true });
  }, [navigate]);

  const value = useMemo(
    () => ({
      token,
      user: token,
      login,
      logout,
    }),
    [token, login, logout]
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};
