import axios from "axios";
import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";

type Props = {
  id: number;
  onClose: () => void;
};

export const EditModal = ({ id, onClose }: Props) => {
  const { token } = useAuth();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [start_date, setStart_date] = useState("");
  const [end_date, setEnd_date] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (!token) {
        setError("Token não encontrado. Por favor, faça login novamente.");
        setLoading(false);
        return;
      }

      const response = await axios.put(
        `http://127.0.0.1:8000/api/tasks/${id}`,
        {
          title: title,
          description: description,
          start_date: start_date,
          end_date: end_date,
          status: status,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Resposta da API:", response.data);

      window.location.reload();
    } catch (err) {
      console.error("Erro na requisição:", err);

      if (axios.isAxiosError(err)) {
        if (err.response?.status === 401) {
          setError(
            "Token expirado ou inválido. Por favor, faça login novamente."
          );
        } else if (err.response?.data?.message) {
          setError(err.response.data.message);
        } else {
          setError("Erro ao criar tarefa. Tente novamente.");
        }
      } else {
        setError("Erro ao criar tarefa. Tente novamente.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const response = await axios.get(
          `http://127.0.0.1:8000/api/tasks/${id}`,
          {
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const dados = response.data.data;

        setTitle(dados.title);
        setDescription(dados.description);
        setStart_date(dados.start_date?.slice(0, 10) ?? "");
        setEnd_date(dados.end_date?.slice(0, 10) ?? "");
        setStatus(dados.status);
      } catch (error) {
        console.log(error);
      }
    };
    fetchTask();
  }, [id, token]);

  return (
    <div className="top-0 right-0 left-0 bottom-0">
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        {/* Modal */}
        <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 relative">
          {/* Fechar */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>

          <h2 className="text-xl font-semibold mb-4">Editar Tarefa</h2>

          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Título */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Título
              </label>
              <input
                placeholder="titulo da tarefa"
                type="text"
                name="title"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-1 w-full border rounded-md px-3 py-2"
              />
            </div>

            {/* Descrição */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Descrição
              </label>
              <textarea
                placeholder="Descrição da tarefa"
                name="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="mt-1 w-full border rounded-md px-3 py-2"
              />
            </div>

            {/* Datas */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-gray-700">
                  Início da tarefa
                </label>
                <input
                  type="date"
                  name="start_date"
                  value={start_date}
                  onChange={(e) => setStart_date(e.target.value)}
                  className="mt-1 w-full border rounded-md px-2 py-1"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700">
                  Fim da tarefa
                </label>
                <input
                  type="date"
                  name="end_date"
                  value={end_date}
                  onChange={(e) => setEnd_date(e.target.value)}
                  className="mt-1 w-full border rounded-md px-2 py-1"
                />
              </div>
            </div>

            {/* Status */}
            <div>
              <label className="block text-sm text-gray-700">Status</label>
              <select
                name="status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="mt-1 w-full border rounded-md px-3 py-2"
              >
                <option value="" disabled>
                  Escolha um status
                </option>
                <option value="todo">A fazer</option>
                <option value="progress">Em progresso</option>
                <option value="test">Em teste</option>
                <option value="done">Concluída</option>
              </select>
            </div>

            {/* Botões */}
            <div className="flex justify-end gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border rounded-md"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Salvando..." : "Salvar"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
