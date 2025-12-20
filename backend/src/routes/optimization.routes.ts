const express = require("express");
const router = express.Router();
const { optimizeShipment } = require("../controllers/shipmentController");

router.post("/:shipmentId", optimizeShipment);

module.exports = router;
