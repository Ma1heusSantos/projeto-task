"use client";

import { ModalTask } from "@/app/components/ModalTask";
import { TaskType } from "@/types/taskType";
import axios from "axios";
import { useAuth } from "@/app/contexts/AuthContext";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { PencilSquareIcon } from "@heroicons/react/24/outline";
import { DeleteIcon } from "@/app/components/DeleteIcon";

import { useEffect, useState } from "react";
import { EditModal } from "@/app/components/EditModal";

export default function DashboardPage() {
  const [task, setTask] = useState<TaskType[]>([]);
  const [taskId, setTaskId] = useState<number | null>();
  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const { token } = useAuth();

  useEffect(() => {
    async function fetchTask() {
      try {
        if (!token) {
          console.log("Token não encontrado ❌ ");
          return;
        }
        axios
          .get("http://127.0.0.1:8000/api/tasks", {
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
              Authorization: `Bearer ${token}`,
            },
          })
          .then((response) => {
            // A API retorna { success: true, data: [...] }
            const tasks = response.data?.data || [];
            setTask(Array.isArray(tasks) ? tasks : []);
          })
          .catch((error) => {
            console.error("erro na request", error);
            setTask([]);
          });
      } catch (erro) {
        console.log(erro);
      }
    }
    if (token) {
      fetchTask();
    }
  }, [token]);

  // Função para renderizar cards de tarefas
  const renderTaskCards = (status: string) => {
    const filteredTasks = task.filter((item) => item.status === status);

    if (filteredTasks.length === 0) {
      return (
        <p className="text-sm text-gray-500 text-center py-4">Nenhuma tarefa</p>
      );
    }

    const statusStyles: Record<string, string> = {
      todo: "bg-gray-50 border-gray-300",
      progress: "bg-purple-50 border-purple-300",
      test: "bg-blue-50 border-blue-300",
      done: "bg-green-50 border-green-300",
    };

    const statusTextStyles: Record<string, string> = {
      todo: "text-gray-500",
      progress: "text-purple-600",
      test: "text-blue-600",
      done: "text-green-600",
    };

    return filteredTasks.map((item, index) => (
      <Draggable key={item.id} draggableId={item.id.toString()} index={index}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            className={`bg-blue-50 border border-blue-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-move ${
              statusStyles[item.status] ?? "bg-gray-50 border-gray-300"
            } ${snapshot.isDragging ? "shadow-lg opacity-90" : ""} `}
          >
            <div className="flex justify-between">
              <h3
                className={`font-semibold ${
                  statusTextStyles[item.status] ?? "text-black"
                } mb-2`}
              >
                {item.title}
              </h3>
              <div className="flex gap-3 justify-center items-center">
                <PencilSquareIcon
                  onClick={() => {
                    setTaskId(item.id);
                    setShowEditModal(true);
                  }}
                  className={`h-5 w-5 cursor-pointer hover:scale-110 transition-transform ${
                    statusTextStyles[item.status] ?? "text-blue-500"
                  }`}
                />
                <DeleteIcon
                  id={item.id}
                  color={statusTextStyles[item.status] ?? "text-blue-500"}
                />
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-3">{item.description}</p>
            <div className="flex justify-between items-center">
              <span
                className={`text-xs ${
                  statusTextStyles[item.status] ?? "text-gray-500"
                }`}
              >
                {item.start_date
                  ? new Date(item.start_date).toLocaleDateString("pt-BR")
                  : "Sem data"}
              </span>
              <span
                className={`px-2 py-1 rounded text-xs font-medium capitalize ${
                  statusTextStyles[item.status] ?? "text-gray-500"
                }`}
              >
                {item.status}
              </span>
            </div>
          </div>
        )}
      </Draggable>
    ));
  };
  const onDragEnd = async (result: {
    destination: { droppableId: string; index: number } | null;
    draggableId: string;
  }) => {
    const { destination, draggableId } = result;

    if (!destination) return;

    const newStatus = destination.droppableId as string;

    setTask((prev) =>
      prev.map((task) =>
        task.id.toString() === draggableId
          ? { ...task, status: newStatus }
          : task
      )
    );
    try {
      const response = await axios.patch(
        `http://127.0.0.1:8000/api/tasks/${draggableId}/status`,
        {
          status: newStatus,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log(response.data);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="w-full bg-linear-to-br from-gray-50 to-gray-100 p-4 md:p-6">
      <DragDropContext onDragEnd={onDragEnd}>
        {/* Header */}
        <div className="max-w-7xl mx-auto mb-6 flex justify-between">
          <h1 className="text-3xl font-bold text-gray-900">
            Quadro de Tarefas
          </h1>
          <button
            className="w-36 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold text-base transition-all duration-100 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 shadow-md hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98]"
            type="submit"
            onClick={() => setShowModal(!showModal)}
          >
            Criar Tarefa
          </button>
        </div>

        {/* Kanban Columns */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Coluna: To Do */}
          <Droppable droppableId="todo">
            {(provided, snapshot) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className={`bg-white rounded-lg shadow-md p-4 ${
                  snapshot.isDraggingOver ? "bg-blue-50" : ""
                }`}
              >
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-semibold text-gray-700">
                    A fazer
                  </h2>
                  <span className="bg-gray-200 text-gray-700 px-2 py-1 rounded-full text-sm font-medium">
                    {task.filter((item) => item.status === "todo").length}
                  </span>
                </div>

                <div className="space-y-3">{renderTaskCards("todo")}</div>
                {provided.placeholder}
              </div>
            )}
          </Droppable>

          {/* Coluna: In Progress */}
          <Droppable droppableId="progress">
            {(provided, snapshot) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className={`bg-white rounded-lg shadow-md p-4 ${
                  snapshot.isDraggingOver ? "bg-yellow-50" : ""
                }`}
              >
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-semibold text-purple-700">
                    Em Progresso
                  </h2>
                  <span className="bg-purple-200 text-purple-800 px-2 py-1 rounded-full text-sm font-medium">
                    {task.filter((item) => item.status === "progress").length}
                  </span>
                </div>

                <div className="space-y-3">{renderTaskCards("progress")}</div>
                {provided.placeholder}
              </div>
            )}
          </Droppable>

          {/* Coluna: Em Teste */}
          <Droppable droppableId="test">
            {(provided, snapshot) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className={`bg-white rounded-lg shadow-md p-4 ${
                  snapshot.isDraggingOver ? "bg-purple-50" : ""
                }`}
              >
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-semibold text-blue-700">
                    Em Teste
                  </h2>
                  <span className="bg-blue-200 text-blue-800 px-2 py-1 rounded-full text-sm font-medium">
                    {task.filter((item) => item.status === "test").length}
                  </span>
                </div>

                <div className="space-y-3">{renderTaskCards("test")}</div>
                {provided.placeholder}
              </div>
            )}
          </Droppable>

          {/* Coluna: Done */}
          <Droppable droppableId="done">
            {(provided, snapshot) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className={`bg-white rounded-lg shadow-md p-4 ${
                  snapshot.isDraggingOver ? "bg-green-50" : ""
                }`}
              >
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-semibold text-green-700">
                    Concluidas
                  </h2>
                  <span className="bg-green-200 text-green-800 px-2 py-1 rounded-full text-sm font-medium">
                    {task.filter((item) => item.status === "done").length}
                  </span>
                </div>

                <div className="space-y-3">{renderTaskCards("done")}</div>
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </div>
      </DragDropContext>
      {showModal && <ModalTask onClose={() => setShowModal(false)} />}
      {showEditModal && taskId && (
        <EditModal id={taskId} onClose={() => setShowEditModal(false)} />
      )}
    </div>
  );
}
