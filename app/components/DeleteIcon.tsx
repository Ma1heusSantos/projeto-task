import { TrashIcon } from "@heroicons/react/24/outline";
import axios from "axios";
import { useAuth } from "../contexts/AuthContext";
import { useState } from "react";
import { ConfirmModal } from "./ConfirmModal";
import { TaskType } from "@/types/taskType";

type Props = {
  id: number;
  color: string;
};

export const DeleteIcon = ({ id, color }: Props) => {
  const { token } = useAuth();
  const [task, setTask] = useState<TaskType>();
  const [showModal, setShowModal] = useState(false);

  const handleClick = async () => {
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
      setTask(response.data.data);
    } catch (error) {
      console.log(error);
    }

    setShowModal(true);
  };

  return (
    <>
      {showModal && task && (
        <ConfirmModal task={task} onClose={() => setShowModal(false)} />
      )}
      <TrashIcon
        onClick={handleClick}
        className={`h-5 w-5 cursor-pointer ${color} hover:text-red-700 hover:scale-110 transition-transform`}
      />
    </>
  );
};
