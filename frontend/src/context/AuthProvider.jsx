import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import * as authApi from "../api/auth";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // When the app opens, ask the server: "is this person already logged in?"
  useEffect(() => {
    // sessionStorage belongs to this tab, so another tab can sign in separately.
    if (!sessionStorage.getItem("studydesk_token")) {
      authApi.logoutUser().catch(() => {}); // clear any legacy shared cookie
      setLoading(false);
      return;
    }
    authApi
      .getCurrentUser()
      .then((data) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  // If request says "you are not logged in any more", logs out user .
  useEffect(() => {
    function handleExpired() {
      sessionStorage.removeItem("studydesk_token");
      setUser(null);
    }
    window.addEventListener("auth:expired", handleExpired);
    return () => window.removeEventListener("auth:expired", handleExpired);
  }, []);

  async function login(credentials) {
    const data = await authApi.loginUser(credentials);
    sessionStorage.setItem("studydesk_token", data.token);
    setUser(data.user);
  }

  async function register(details) {
    await authApi.registerUser(details);
  }

  async function logout() {
    sessionStorage.removeItem("studydesk_token");
    try {
      await authApi.logoutUser();
    } catch {
      // Clear the local session even if the server cannot be reached.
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
