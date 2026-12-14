import express from "express";

import {
  registerUser,
  loginUser,
  getUserProfile
} from "../controllers/authController.js";

import {
  protect,
  adminOnly
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected customer route
router.get("/profile", protect, getUserProfile);

// Protected admin test route
router.get("/admin", protect, adminOnly, (req, res) => {
  res.json({
    message: "Welcome Admin! Access granted."
  });
});

export default router;