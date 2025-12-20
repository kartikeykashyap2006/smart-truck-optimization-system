import { Router } from "express";
import { createShipment, getMyShipments } from "../controllers/shipment.controller";
import { protect, authorize } from "../middlewares/auth.middleware";

const router = Router();

// Endpoint: http://localhost:5050/api/shipments
router.post("/", protect, authorize("WAREHOUSE_MANAGER"), createShipment);
router.get("/", protect, authorize("WAREHOUSE_MANAGER"), getMyShipments);

export default router;