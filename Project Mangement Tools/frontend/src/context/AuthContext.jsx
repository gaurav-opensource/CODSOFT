import { createContext, useState, useEffect } from "react";
import { getToken, getUser, removeToken, storeToken } from "../utils/token";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Load user from localStorage
  useEffect(() => {
    const savedUser = getUser();
    const token = getToken();
    if (token && savedUser) {
      setUser(savedUser);
    }
  }, []);

  const login = (userData, token) => {
    storeToken(token, userData);
    setUser(userData);
  };

  const logout = () => {
    removeToken();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
