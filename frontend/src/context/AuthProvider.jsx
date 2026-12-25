import { useEffect, useState } from "react";
import AuthContext from "./AuthContext";
import * as authApi from "../api/auth";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // When the app opens, ask the server: "is this person already logged in?"
  useEffect(() => {
    authApi
      .me()
      .then((data) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  // If request says "you are not logged in any more", logs out user .
  useEffect(() => {
    function handleExpired() {
      setUser(null);
    }
    window.addEventListener("auth:expired", handleExpired);
    return () => window.removeEventListener("auth:expired", handleExpired);
  }, []);

  async function login(credentials) {
    const data = await authApi.login(credentials);
    setUser(data.user);
  }

  async function register(details) {
    await authApi.register(details);
  }

  async function logout() {
    try {
      await authApi.logout();
    } catch {
    }
    setUser(null);
  }

  // Used after the profile changes (new name, new picture) so every page updates.
  function updateUser(nextUser) {
    setUser(nextUser);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}