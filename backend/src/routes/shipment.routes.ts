import express from "express";
import { protect } from "../middlewares/auth.middleware";
import {
  createShipment,
  getMyShipments,
  updateShipment,
  updateShipmentStatus,
  deleteShipment,
  getDashboardMetrics,
} from "../controllers/shipment.controller";

const router = express.Router();

/* ===========================
   AUTH REQUIRED
=========================== */
router.use(protect);

/* ===========================
   SHIPMENT ROUTES
=========================== */
router.post("/", createShipment);
router.get("/my", getMyShipments);
router.get("/metrics", getDashboardMetrics);
router.put("/:id", updateShipment);
router.patch("/:id/status", updateShipmentStatus);
router.delete("/:id", deleteShipment);

export default router;
