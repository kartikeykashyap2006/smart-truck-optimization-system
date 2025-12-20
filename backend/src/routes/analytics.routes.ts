import express from "express";
import { getGlobalMetrics } from "../controllers/analytics.controller";
import { protect } from "../middlewares/auth.middleware";

const router = express.Router();
router.get("/impact", protect, getGlobalMetrics);

export default router;