import { useState } from "react";
import API from "../api";

const TaskList = ({ tasks, fetchTasks }) => {

  const [editingTask, setEditingTask] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const toggleStatus = async (task) => {
    const newStatus = task.status === "pending" ? "completed" : "pending";

    await API.put(`/${task._id}`, {
      status: newStatus,
    });

    fetchTasks();
  };

  const deleteTask = async (id) => {
    await API.delete(`/${id}`);
    fetchTasks();
  };

  const startEdit = (task) => {
    setEditingTask(task._id);
    setEditTitle(task.title);
    setEditDescription(task.description);
  };

  const updateTask = async (id) => {
    await API.put(`/${id}`, {
      title: editTitle,
      description: editDescription,
    });

    setEditingTask(null);
    fetchTasks();
  };

  return (
    <div>
      {tasks.map((task) => (
        <div key={task._id} className="border p-3 mb-2">

          {editingTask === task._id ? (
            <div>
              <input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="border p-1 mr-2"
              />

              <input
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                className="border p-1 mr-2"
              />

              <button
                onClick={() => updateTask(task._id)}
                className="bg-green-500 text-white px-2"
              >
                Save
              </button>
            </div>
          ) : (
            <div className="flex justify-between">
              <div>
                <h3
                  className={`font-bold cursor-pointer ${
                    task.status === "completed" ? "line-through" : ""
                  }`}
                  onClick={() => toggleStatus(task)}
                >
                  {task.title}
                </h3>

                <p className="text-sm text-gray-600">
                  {task.description}
                </p>

                <span className="text-xs text-gray-400">
                  {new Date(task.created_at).toLocaleString()}
                </span>
              </div>

              <div className="space-x-2">
                <button
                  onClick={() => startEdit(task)}
                  className="text-blue-500"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteTask(task._id)}
                  className="text-red-500"
                >
                  Delete
                </button>
              </div>
            </div>
          )}

        </div>
      ))}
    </div>
  );
};

export default TaskList;