import { Router } from "express";
import { protect, authorize } from "../middlewares/auth.middleware";

const router = Router();

// Example route: Get current user profile
// GET /api/user/profile
router.get("/profile", protect, (req: any, res) => {
  res.json({
    message: "User profile fetched successfully",
    user: req.user,
  });
});

// Example Admin-only route
router.get("/admin-stats", protect, authorize("ADMIN"), (req, res) => {
  res.json({ message: "Welcome Admin" });
});

export default router;