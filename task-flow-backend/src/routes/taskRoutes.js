const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  aiSuggestTask,
} = require("../controllers/taskController");

// AI Suggestion
router.post("/ai-suggest", authMiddleware, aiSuggestTask);

// Task CRUD
router.post("/", authMiddleware, createTask);
router.get("/:boardId", authMiddleware, getTasks);
router.put("/:id", authMiddleware, updateTask);
router.delete("/:id", authMiddleware, deleteTask);

module.exports = router;