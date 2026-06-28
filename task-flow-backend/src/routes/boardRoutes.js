const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  createBoard,
  getBoards,
  updateBoard,
  deleteBoard,
} = require("../controllers/boardController");

// Create Board
router.post("/", authMiddleware, createBoard);

// Get All Boards
router.get("/", authMiddleware, getBoards);

// Update Board
router.put("/:id", authMiddleware, updateBoard);

// Delete Board
router.delete("/:id", authMiddleware, deleteBoard);

module.exports = router;