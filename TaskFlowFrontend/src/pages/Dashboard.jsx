import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";
import api from "../services/api";

import Navbar from "../components/Navbar";
import BoardForm from "../components/BoardForm";
import BoardCard from "../components/BoardCard";

function Dashboard() {
  const navigate = useNavigate();

  const [boards, setBoards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBoards();
  }, []);

  const fetchBoards = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/");
        return;
      }

      const res = await api.get("/boards", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setBoards(res.data.boards);
    } catch (error) {
      console.error(error);

      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/");
      } else {
        alert("Failed to fetch boards.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">

      <Navbar />

      <div className="dashboard-container">

        <BoardForm fetchBoards={fetchBoards} />

        <h2>Your Boards</h2>

        {loading ? (
          <p>Loading boards...</p>
        ) : boards.length === 0 ? (
          <p>No Boards Found</p>
        ) : (
          <div className="board-grid">
            {boards.map((board) => (
              <BoardCard
                key={board.id}
                board={board}
                fetchBoards={fetchBoards}
              />
            ))}
          </div>
        )}

      </div>

    </div>
  );
}

export default Dashboard;