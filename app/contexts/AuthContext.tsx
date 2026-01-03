"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface AuthContextType {
  token: string | null;
  setToken: (token: string | null) => void;
  isAuthenticated: boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setTokenState] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Carregar token do localStorage ao inicializar
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (storedToken) {
      setTokenState(storedToken.trim());
    }
    setIsLoading(false);
  }, []);

  // Sincronizar token com localStorage
  const setToken = (newToken: string | null) => {
    if (newToken) {
      const cleanToken = newToken.trim();
      setTokenState(cleanToken);
      localStorage.setItem("token", cleanToken);
    } else {
      setTokenState(null);
      localStorage.removeItem("token");
    }
  };

  // Função de logout
  const logout = () => {
    setToken(null);
  };

  const isAuthenticated = !!token;

  // Não renderizar children até carregar o token do localStorage
  if (isLoading) {
    return null;
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        setToken,
        isAuthenticated,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth deve ser usado dentro de um AuthProvider");
  }
  return context;
}




