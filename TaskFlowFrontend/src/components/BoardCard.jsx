import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./BoardCard.css";

function BoardCard({ board, fetchBoards }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const deleteBoard = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this board?"
    );

    if (!confirmDelete) return;

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      await api.delete(`/boards/${board.id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Board deleted successfully ✅");

      fetchBoards();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to delete board");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="board-card">
      <div className="board-top">
        <div className="board-icon">📋</div>

        <h3>{board.title}</h3>
      </div>

      <p className="board-description">
        {board.description || "No description available."}
      </p>

      <button
        className="open-btn"
        onClick={() => navigate(`/board/${board.id}`)}
      >
        🚀 Open Board
      </button>

      <button
        className="delete-board-btn"
        onClick={deleteBoard}
        disabled={loading}
      >
        {loading ? "Deleting..." : "🗑 Delete Board"}
      </button>
    </div>
  );
}

export default BoardCard;