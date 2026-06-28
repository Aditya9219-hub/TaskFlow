const db = require("../config/db");

// =======================
// Create Board
// =======================
const createBoard = async (req, res) => {
  try {
    const { title, description } = req.body;
    const owner_id = req.user.id;

    if (!title) {
      return res.status(400).json({
        success: false,
        message: "Board title is required",
      });
    }

    await db.query(
      "INSERT INTO boards(title, description, owner_id) VALUES (?, ?, ?)",
      [title, description, owner_id]
    );

    res.status(201).json({
      success: true,
      message: "Board created successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================
// Get Boards
// =======================
const getBoards = async (req, res) => {
  try {
    const [boards] = await db.query(
      "SELECT * FROM boards WHERE owner_id = ?",
      [req.user.id]
    );

    res.status(200).json({
      success: true,
      boards,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================
// Update Board
// =======================
const updateBoard = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    const [result] = await db.query(
      "UPDATE boards SET title=?, description=? WHERE id=? AND owner_id=?",
      [title, description, id, req.user.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Board not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Board updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================
// Delete Board
// =======================
const deleteBoard = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await db.query(
      "DELETE FROM boards WHERE id=? AND owner_id=?",
      [id, req.user.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Board not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Board deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createBoard,
  getBoards,
  updateBoard,
  deleteBoard,
};