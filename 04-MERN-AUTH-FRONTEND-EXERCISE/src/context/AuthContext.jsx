/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";
import { getErrorMessage, setUnauthorizedHandler } from "../api/axiosClient";
import { getMe, loginUser, logoutUser, registerUser } from "../api/authApi";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");
  const [notice, setNotice] = useState("");

  const signIn = (nextUser) => {
    setUser(nextUser);
    setStatus("authenticated");
    setNotice("");
  };

  const signOut = (message = "") => {
    setUser(null);
    setStatus("guest");
    setNotice(message);
  };

  useEffect(() => {
    setUnauthorizedHandler(() => signOut("Session expired. Please log in again."));

    let ignore = false;
    getMe({ initial: true })
      .then((me) => !ignore && signIn(me))
      .catch((error) => {
        if (ignore) return;
        // 401 just means "guest": show nothing
        signOut(error.response?.status === 401 ? "" : getErrorMessage(error));
      });
    return () => {
      ignore = true;
    };
  }, []);

  const login = async (credentials) => signIn(await loginUser(credentials));
  const register = (form) => registerUser(form);
  const reloadProfile = async () => setUser(await getMe());

  const logout = async () => {
    try {
      await logoutUser();
    } catch {
      // Even if the call fails, log out on this side
    } finally {
      signOut();
    }
  };

  const value = { user, status, notice, setNotice, login, register, logout, reloadProfile };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
