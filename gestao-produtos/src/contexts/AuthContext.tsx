import { createContext, useEffect, useState } from "react";
import type { User } from "../types/User";
import { useNavigate } from "react-router-dom";
import type { AuthContextData, IAuthProvider } from "@/types/AuthContextData";
import { api } from "@/services/HttpRequest";
import toast from "react-hot-toast";

export const AuthContext = createContext<AuthContextData>(
  {} as AuthContextData
);

export const AuthProvider = ({ children }: IAuthProvider) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("u");
    const storedToken = localStorage.getItem("t");

    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      setToken(storedToken);
    }
  }, []);

  async function login(email: string, password: string) {
    try {
      const response = await api.post("/auth/login", { email, password });
      if (response.status == 201 || response.status == 200) {
        const loggedUser: User = response.data;
        localStorage.setItem("u", JSON.stringify(loggedUser));
        localStorage.setItem("t", JSON.stringify(loggedUser.accessToken));
        setToken(loggedUser.accessToken);
        setUser(loggedUser);
        navigate("/produtos/dashboard");
        toast.success(`Bem-vindo, ${loggedUser.name}!`, {
          duration: 4000,
        });
      }
    } catch {
      toast.error("Erro ao fazer login. Verifique suas credenciais.");
    }
  }

  function logout() {
    localStorage.removeItem("u");
    localStorage.removeItem("t");
    setUser(null);
    setToken(null);
    navigate("/");
  }

  return (
    <AuthContext.Provider value={{ login, logout, user, token, setToken }}>
      {children}
    </AuthContext.Provider>
  );
};
