import { useState } from "react";

type Props = {
  onClose: () => void;
};

export const ModalTask = ({ onClose }: Props) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [start_date, setStart_date] = useState("");
  const [end_date, setEnd_date] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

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

          <h2 className="text-xl font-semibold mb-4">Criar nova tarefa</h2>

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
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Salvar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
