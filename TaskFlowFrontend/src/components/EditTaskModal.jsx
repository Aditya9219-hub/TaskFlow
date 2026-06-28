import { useState } from "react";
import api from "../services/api";

function EditTaskModal({ task, fetchTasks, closeModal }) {
const [title, setTitle] = useState(task.title);
const [description, setDescription] = useState(task.description);
const [status, setStatus] = useState(task.status);

const updateTask = async (e) => {
    e.preventDefault();

    try {

        const token = localStorage.getItem("token");

        await api.put(
            `/tasks/${task.id}`,
            {
                title,
                description,
                status,
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        fetchTasks();
        closeModal();

    } catch (error) {
        console.log(error);
        alert("Failed to update task");
    }
};

return (
    <div className="modal">

        <div className="modal-content">

            <h2>Edit Task</h2>

            <form onSubmit={updateTask}>

                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="todo">Todo</option>
                    <option value="inprogress">In Progress</option>
                    <option value="done">Done</option>
                </select>

                <button type="submit">
                    Update Task
                </button>

                <button
                    type="button"
                    onClick={closeModal}
                >
                    Cancel
                </button>

            </form>

        </div>

    </div>
);


}

export default EditTaskModal;
