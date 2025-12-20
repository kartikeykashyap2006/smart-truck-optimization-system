import express from "express";
import {
  getImpactMetrics, // ✅ changed
  exportImpactCSV
} from "../controllers/analytics.controller";
import { protect } from "../middlewares/auth.middleware";

const router = express.Router();

// GET http://localhost:5050/api/analytics/impact
router.get("/impact", protect, getImpactMetrics); // ✅ changed

// GET http://localhost:5050/api/analytics/export
router.get("/export", protect, exportImpactCSV);

export default router;
