import { useState } from "react";
import api from "../services/api";

function BoardForm({ fetchBoards }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      return alert("Board title is required");
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      await api.post(
        "/boards",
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

      setTitle("");
      setDescription("");

      fetchBoards();

      alert("Board created successfully ✅");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to create board");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="board-form">
      <h2>Create New Board</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Board Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Board Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows="4"
        />

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Board"}
        </button>
      </form>
    </div>
  );
}

export default BoardForm;