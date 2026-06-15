import { createContext, useContext, useEffect, useState } from "react";
import { setTokenGetter, setRefreshToken } from "../api/axios";
import api from "../api/axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [accessToken, setAccessToken] = useState(null);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Function to refresh access token using the refresh token (handled by server via httpOnly cookie)
  async function getNewAccessToken() {
    try {
      const response = await api.post("/auth/refresh-token");
      const data = response.data;
      if (data.success) {
        setAccessToken(data.accessToken);
        setUser(data.user);
      }
    } catch (error) {
      console.error("Failed to refresh access token", error);
      setAccessToken(null);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }

  // On app load, call the getNewAccessToken function
  useEffect(() => {
    getNewAccessToken();
  }, []);

  // Provide the token getter and refresh function to the axios interceptor
  useEffect(() => {
    setTokenGetter(() => accessToken);
    setRefreshToken(() => getNewAccessToken);
  }, [accessToken]);

  // Store access token and user data in state
  function onAuthSuccess(token, userData) {
    setAccessToken(token);
    setUser(userData);
  }

  // Logout: clear access token and user data from state
  async function onLogout() {
    try {
      const response = await api.post("/auth/logout");
      console.log(response.data.message);
    } catch (error) {
      console.error("Logout failed", error);
    } finally {
      setAccessToken(null);
      setUser(null);
    }
  }

  const value = {
    accessToken,
    user,
    onAuthSuccess,
    onLogout,
    isLoading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === null) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
