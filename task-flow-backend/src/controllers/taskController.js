const db = require("../config/db");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const genAI1 = require("../config/gemini");
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// =======================
// Create Task
// =======================
const createTask = async (req, res) => {
  try {
    const {
      title,
      description,
      status,
      priority,
      due_date,
      board_id,
    } = req.body;

    await db.query(
      `INSERT INTO tasks(title, description, status, priority, due_date, board_id)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [title, description, status, priority, due_date, board_id]
    );

    res.status(201).json({
      success: true,
      message: "Task created successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================
// Get Tasks
// =======================
const getTasks = async (req, res) => {
  try {
    const { boardId } = req.params;

    const [tasks] = await db.query(
      "SELECT * FROM tasks WHERE board_id = ?",
      [boardId]
    );

    res.status(200).json({
      success: true,
      tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================
// Update Task
// =======================
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      title,
      description,
      status,
      priority,
      due_date,
    } = req.body;

    await db.query(
      `UPDATE tasks
       SET title=?, description=?, status=?, priority=?, due_date=?
       WHERE id=?`,
      [title, description, status, priority, due_date, id]
    );

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================
// Delete Task
// =======================
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM tasks WHERE id=?", [id]);

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================
// AI Suggest Task
// =======================
const aiSuggestTask = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "Title and Description are required.",
      });
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const prompt = `
You are an AI Task Management Assistant.

Task Title:
${title}

Task Description:
${description}

Analyze the task and suggest:

1. Priority (Low, Medium, or High)
2. Estimated Due Days
3. One short productivity tip.

Reply ONLY in this format:

Priority:
Due Days:
Tip:
`;

    const result = await model.generateContent(prompt);

    const suggestion = result.response.text();

    res.status(200).json({
      success: true,
      suggestion,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  aiSuggestTask,
};