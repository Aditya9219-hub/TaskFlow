import { useState } from "react";
import api from "../services/api";
import "./TaskForm.css";
function TaskForm({ boardId, fetchTasks }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("todo");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");

  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      return alert("Task title is required");
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      await api.post(
        "/tasks",
        {
          board_id: boardId,
          title,
          description,
          status,
          priority,
          due_date: dueDate,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTitle("");
      setDescription("");
      setStatus("todo");
      setPriority("Medium");
      setDueDate("");

      fetchTasks();

      alert("Task created successfully ✅");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to create task");
    } finally {
      setLoading(false);
    }
  };

  const getAISuggestion = async () => {
    if (!title.trim()) {
      return alert("Enter a task title first.");
    }

    try {
      setAiLoading(true);

      const token = localStorage.getItem("token");

      const res = await api.post(
        "/tasks/ai-suggest",
        {
          title,
          description,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(res.data.suggestion);
    } catch (error) {
      console.error(error);
      alert("Failed to get AI suggestion");
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="task-form">
      <h2>Create Task</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Task Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows="3"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="todo">Todo</option>
          <option value="inprogress">In Progress</option>
          <option value="done">Done</option>
        </select>

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
<div className="task-buttons">
  <button
    type="button"
    className="ai-btn"
    onClick={getAISuggestion}
    disabled={aiLoading}
  >
    {aiLoading ? "🤖 Thinking..." : "🤖 AI Suggestion"}
  </button>

  <button
    type="submit"
    className="create-btn"
    disabled={loading}
  >
    {loading ? "Creating..." : "➕ Create Task"}
  </button>
</div>

      </form>
    </div>
  );
}

export default TaskForm;