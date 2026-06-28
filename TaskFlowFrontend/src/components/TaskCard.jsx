import { useState } from "react";
import api from "../services/api";
import EditTaskModal from "./EditTaskModal";

function TaskCard({ task, fetchTasks }) {
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const deleteTask = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      await api.delete(`/tasks/${task.id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Task deleted successfully ✅");
      fetchTasks();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to delete task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="task-card">
        <h3>{task.title}</h3>

        <p>{task.description}</p>

        <p className={`status ${task.status}`}>
          <strong>Status:</strong> {task.status}
        </p>

        <p className={`priority ${task.priority?.toLowerCase()}`}>
          <strong>Priority:</strong> {task.priority || "Medium"}
        </p>

        <p>
          <strong>📅 Due Date:</strong>{" "}
          {task.due_date
            ? new Date(task.due_date).toLocaleDateString()
            : "Not Set"}
        </p>

        <div className="task-actions">
          <button
            className="edit-btn"
            onClick={() => setShowModal(true)}
          >
            ✏ Edit
          </button>

          <button
            className="delete-btn"
            onClick={deleteTask}
            disabled={loading}
          >
            {loading ? "Deleting..." : "🗑 Delete"}
          </button>
        </div>
      </div>

      {showModal && (
        <EditTaskModal
          task={task}
          fetchTasks={fetchTasks}
          closeModal={() => setShowModal(false)}
        />
      )}
    </>
  );
}

export default TaskCard;