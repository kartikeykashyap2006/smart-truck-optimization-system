const express = require("express");
const router = express.Router();

const {
  createShipment,
  getShipments,
  deleteShipment,
  optimizeShipment,
  advanceShipmentStatus,
  updateShipment,
} = require("../controllers/shipmentController");

/* =========================
   SHIPMENTS CRUD
========================= */
router.post("/", createShipment);
router.get("/", getShipments);
router.put("/:id", updateShipment);
router.delete("/:id", deleteShipment);

/* =========================
   OPTIMIZE (ONLY Pending → Optimized)
========================= */
router.post("/:id/optimize", optimizeShipment);

/* =========================
   ADVANCE STATUS
   Optimized → Booked → In Transit
========================= */
router.patch("/:id/advance", advanceShipmentStatus);

module.exports = router;
