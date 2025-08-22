import axios, { AxiosError } from "axios";
import { useEffect, useState, type ReactNode } from "react";
import { getTokenCookie } from "../utils/getTokenCookie";
import { baseUrl } from "../baseUrl";
import AuthContext from "../contexts/AuthContext";

interface ErrorResponse {
  message?: string;
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userString = localStorage.getItem("user");
    const storedUser = userString ? JSON.parse(userString) : null;
    const storedToken = getTokenCookie();

    if (storedUser && storedToken) {
      setUser(storedUser);
      setToken(storedToken);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    const responseInterceptor = axios.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 403) {
          logout();
        }
        return Promise.reject(error);
      }
    );

    return () => {
      axios.interceptors.response.eject(responseInterceptor);
    };
  }, []);

  const login = async (credentials: object) => {
    try {
      const response = await axios.post(`${baseUrl}/auth/login`, credentials, {
        headers: { "Content-Type": "application/json" },
      });

      const { token: authToken } = response.data;

      const userResponse = await axios.get(`${baseUrl}/auth/user`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
      });

      setUser(userResponse.data);
      setToken(authToken);
      localStorage.setItem("user", JSON.stringify(userResponse.data));
      const expires = new Date(Date.now() + 2 * 60 * 60 * 1000).toUTCString();
      document.cookie = `token=${authToken}; expires=${expires}; path=/;`;
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;
      throw new Error(
        axiosError.response?.data?.message || "Erro ao fazer login"
      );
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  };

  const register = async (userData: object) => {
    try {
      const response = await axios.post(`${baseUrl}/auth/register`, userData, {
        headers: { "Content-Type": "application/json" },
      });

      if (response.status !== 201) {
        throw new Error("Erro ao realizar o cadastro.");
      }
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;
      throw new Error(
        axiosError.response?.data?.message || "Erro ao fazer cadastro"
      );
    }
  };

  const refreshUser = async () => {
    try {
      const userResponse = await axios.get(`${baseUrl}/auth/user`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      setUser(userResponse.data);
      localStorage.setItem("user", JSON.stringify(userResponse.data));
    } catch (error) {
      logout();
      const axiosError = error as AxiosError<ErrorResponse>;
      throw new Error(
        axiosError.response?.data?.message || "Erro ao fazer login"
      );
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, token, loading, login, logout, register, refreshUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};
