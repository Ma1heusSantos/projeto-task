import axios from "axios";
import { useAuth } from "../contexts/AuthContext";
import { TaskType } from "@/types/taskType";

type Props = {
  task: TaskType;
  onClose: () => void;
};

export const ConfirmModal = ({ task, onClose }: Props) => {
  const { token } = useAuth();

  const deleteTask = async () => {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/tasks/${task.id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      onClose();
      window.location.reload();
    } catch (error) {
      console.error(error);
    }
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
          <h2 className="text-xl font-semibold mb-4">
            Tem certeza que deseja excluir a tarefa{" "}
            <span className="font-bold">
              [{task.id}] - {task.title}
            </span>
            ?
          </h2>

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
              onClick={deleteTask}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Sim
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
