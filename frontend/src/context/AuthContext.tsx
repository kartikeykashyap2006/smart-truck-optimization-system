import { createContext, useContext, useEffect, useState } from "react";
import { loginApi, getProfileApi } from "../services/auth";

/* =========================
   Types
========================= */
export type UserRole = "WAREHOUSE_MANAGER" | "DEALER";

export interface User {
  id: string;
  email: string;
  role: UserRole;
}

/* =========================
   Context Type
========================= */
interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

/* =========================
   Context
========================= */
const AuthContext = createContext<AuthContextType | undefined>(undefined);

/* =========================
   Provider
========================= */
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setLoading(false);
      return;
    }

    getProfileApi()
      .then(setUser)
      .catch(() => {
        localStorage.removeItem("token");
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (email: string, password: string) => {
    const data = await loginApi(email, password);
    localStorage.setItem("token", data.token);
    setUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

/* =========================
   Hook (THIS WAS MISSING)
========================= */
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
};
