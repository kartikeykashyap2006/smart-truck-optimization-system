import express from "express";
import { createBooking, approveBooking, updateTracking } from "../controllers/booking.controller";
import { protect } from "../middlewares/auth.middleware";

const router = express.Router();

// Ensure there are no quotes or slashes inside the path string
router.post("/", protect, createBooking);
router.put("/approve/:id", protect, approveBooking); 
router.put("/track/:id", protect, updateTracking);

export default router;