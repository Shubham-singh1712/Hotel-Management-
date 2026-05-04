import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { fetchMe, loginUser, registerUser, type UserPublic } from "../api/client";

const TOKEN_KEY = "hotel_auth_token";

type AuthState = {
  token: string | null;
  user: UserPublic | null;
  loading: boolean;
};

type AuthContextValue = AuthState & {
  login: (email: string, password: string) => Promise<{ ok: true } | { ok: false; detail: string }>;
  register: (
    email: string,
    password: string,
    fullName: string,
  ) => Promise<{ ok: true } | { ok: false; detail: string }>;
  logout: () => void;
  refreshUser: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState<UserPublic | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }
    const res = await fetchMe(token);
    if (res.ok) {
      setUser(res.user);
    } else {
      localStorage.removeItem(TOKEN_KEY);
      setToken(null);
      setUser(null);
    }
    setLoading(false);
  }, [token]);

  useEffect(() => {
    void refreshUser();
  }, [refreshUser]);

  const login = useCallback(async (email: string, password: string) => {
    const res = await loginUser({ email, password });
    if (!res.ok) return res;
    localStorage.setItem(TOKEN_KEY, res.token);
    setToken(res.token);
    const me = await fetchMe(res.token);
    if (me.ok) setUser(me.user);
    return { ok: true as const };
  }, []);

  const register = useCallback(async (email: string, password: string, fullName: string) => {
    const res = await registerUser({ email, password, full_name: fullName });
    if (!res.ok) return res;
    return login(email, password);
  }, [login]);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      token,
      user,
      loading,
      login,
      register,
      logout,
      refreshUser,
    }),
    [token, user, loading, login, register, logout, refreshUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
