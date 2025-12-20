import { Router } from "express";
import { matchTrucks, bookTruck, seedDummyTrucks } from "../controllers/optimization.controller";
import { protect } from "../middlewares/auth.middleware";

const router = Router();

router.post("/match", protect, matchTrucks);
router.post("/book", protect, bookTruck);
router.post("/seed", protect, seedDummyTrucks);

export default router;