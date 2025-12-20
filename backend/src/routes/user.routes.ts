import { Router, Request, Response } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import { authorizeRoles } from "../middlewares/role.middleware";
import User from "../models/User";

const router = Router();

// Protected route - current user
router.get("/me", authMiddleware, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId;

    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ user });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
});

// ✅ THIS WAS MISSING
router.get(
  "/admin-check",
  authMiddleware,
  authorizeRoles("ADMIN"),
  (req: Request, res: Response) => {
    return res.status(200).json({
      message: "Admin access granted",
    });
  }
);

export default router;