import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";
import "./BoardPage.css";

function BoardPage() {
  const { id } = useParams();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTasks();
  }, [id]);

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get(`/tasks/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTasks(res.data.tasks);
    } catch (error) {
      console.error(error);
      alert("Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading Tasks...</h2>;
  }

  return (
    <div className="board-page">
      <h1>📋 Board Tasks</h1>

      <TaskForm
        boardId={id}
        fetchTasks={fetchTasks}
      />

      <div className="kanban">

        {/* TODO */}
        <div className="column">
          <h2>📝 TODO</h2>

          {tasks.filter(task => task.status === "todo").length === 0 ? (
            <p>No Tasks</p>
          ) : (
            tasks
              .filter(task => task.status === "todo")
              .map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  fetchTasks={fetchTasks}
                />
              ))
          )}
        </div>

        {/* IN PROGRESS */}
        <div className="column">
          <h2>🚀 IN PROGRESS</h2>

          {tasks.filter(task => task.status === "inprogress").length === 0 ? (
            <p>No Tasks</p>
          ) : (
            tasks
              .filter(task => task.status === "inprogress")
              .map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  fetchTasks={fetchTasks}
                />
              ))
          )}
        </div>

        {/* DONE */}
        <div className="column">
          <h2>✅ DONE</h2>

          {tasks.filter(task => task.status === "done").length === 0 ? (
            <p>No Tasks</p>
          ) : (
            tasks
              .filter(task => task.status === "done")
              .map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  fetchTasks={fetchTasks}
                />
              ))
          )}
        </div>

      </div>
    </div>
  );
}

export default BoardPage;