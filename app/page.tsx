"use client";
import { Input } from "./components/Input";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useAuth } from "./contexts/AuthContext";

const Page = () => {
  const router = useRouter();
  const { setToken, isAuthenticated, token } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Redireciona para dashboard se já estiver autenticado
  useEffect(() => {
    if (isAuthenticated && token) {
      router.push("/dashboard");
    }
  }, [isAuthenticated, token, router]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log("🚀 Iniciando requisição de login...");
    console.log("Email:", email);

    axios
      .post(
        "http://127.0.0.1:8000/api/auth/login",
        {
          email: email,
          password: password,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        }
      )
      .then(function (response) {
        console.log("✅ Login realizado com sucesso!", response.data);

        if (response.data.authorization?.token) {
          const token = response.data.authorization.token;
          setToken(token);
          console.log("Token salvo:", token.substring(0, 20) + "...");
          router.push("./dashboard");
        } else {
          console.error("❌ Token não encontrado na resposta:", response.data);
          alert("Erro: Token não encontrado na resposta da API");
        }
      })
      .catch(function (error) {
        console.error("❌ Erro completo:", error);

        if (error.response) {
          const status = error.response.status;
          const errorData = error.response.data;

          console.error("Status:", status);
          console.error("Dados do erro:", errorData);

          let errorMessage = errorData?.message || "Erro ao fazer login";

          if (status === 422 && errorData?.errors) {
            const validationErrors = Object.entries(errorData.errors)
              .map(([field, messages]) => {
                const msgs = Array.isArray(messages)
                  ? messages.join(", ")
                  : messages;
                return `${field}: ${msgs}`;
              })
              .join("\n");

            errorMessage = `Erro de validação:\n\n${validationErrors}`;
          }

          alert(`Erro ${status}: ${errorMessage}`);
        } else if (error.request) {
          // Requisição foi feita mas não houve resposta
          console.error("Sem resposta da API");
          alert(
            "❌ Erro: Não foi possível conectar à API.\n\nVerifique se a API está rodando em http://127.0.0.1:8000"
          );
        } else {
          // Erro ao configurar a requisição
          console.error("Erro:", error.message);
          alert(`Erro: ${error.message}`);
        }
      });
  };
  return (
    <div className="min-h-screen w-full flex flex-col justify-center items-center bg-linear-to-br from-blue-50 via-white to-purple-50 p-4">
      <div className="w-full max-w-md">
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Bem-vindo de volta
            </h1>
            <p className="text-gray-600 text-sm">Faça login para continuar</p>
          </div>

          {/* Form */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Campo Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Email
              </label>
              <Input
                type="email"
                id="email"
                placeholder="seu@email.com"
                value={email}
                onChange={setEmail}
              />
            </div>

            {/* Campo Senha */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Senha
              </label>
              <Input
                type="password"
                id="password"
                placeholder="password"
                value={password}
                onChange={setPassword}
              />
            </div>

            {/* Link "Esqueceu a senha" */}
            <div className="flex justify-end">
              <a
                href="#"
                className="text-sm text-blue-600 hover:text-blue-700 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded"
              >
                Esqueceu a senha?
              </a>
            </div>

            {/* Botão de Login */}

            <button
              className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold text-base transition-all duration-200 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 shadow-md hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98]"
              type="submit"
            >
              Entrar
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Não tem uma conta?{" "}
              <a
                href="#"
                className="text-blue-600 hover:text-blue-700 font-semibold hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded"
              >
                Cadastre-se
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
