"use client";

import { useAuth } from "@/app/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, ReactNode } from "react";

interface ProtectedRouteProps {
  children: ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, token } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Verifica se o usuário está autenticado
    if (!isAuthenticated && !token) {
      // Redireciona para a página de login
      router.push("/");
    }
  }, [isAuthenticated, token, router]);

  // Se não estiver autenticado, não renderiza nada (ou pode mostrar um loading)
  if (!isAuthenticated || !token) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Redirecionando para login...</p>
        </div>
      </div>
    );
  }

  // Se estiver autenticado, renderiza o conteúdo protegido
  return <>{children}</>;
}
