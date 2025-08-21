import { createContext } from "react";
import type { User } from "../types/user";

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (credentials: { email: string; password: string }) => Promise<void>;
  logout: () => void;
  register: (userData: {
    name: string;
    email: string;
    password: string;
  }) => Promise<void>;
  refreshUser: () => Promise<void>;
}

const defaultContextValue: AuthContextType = {
  user: null,
  token: null,
  loading: true,
  login: async () => {},
  logout: () => {},
  register: async () => {},
  refreshUser: async () => {},
};

const AuthContext = createContext<AuthContextType>(defaultContextValue);

export default AuthContext;
