import { Router } from "express";
import { calculateTruckFit } from "../controllers/calculator.controller";
import { protect } from "../middlewares/auth.middleware";

const router = Router();

router.post("/fit", protect, calculateTruckFit);

export default router;