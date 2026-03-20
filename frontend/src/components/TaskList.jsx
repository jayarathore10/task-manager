import API from "../api";

const TaskList = ({ tasks, fetchTasks }) => {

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

  return (
    <div>
      {tasks.map((task) => (
        <div
          key={task._id}
          className="border p-3 mb-2 flex justify-between"
        >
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

          <button
            onClick={() => deleteTask(task._id)}
            className="text-red-500"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default TaskList;