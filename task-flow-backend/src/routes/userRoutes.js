const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

// =======================
// Get Logged-in User Profile
// =======================
router.get("/profile", authMiddleware, async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      message: "Profile fetched successfully",
      user: {
        id: req.user.id,
        email: req.user.email,
      },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

module.exports = router;