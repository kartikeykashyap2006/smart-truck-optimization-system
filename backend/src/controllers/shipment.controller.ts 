const Shipment = require("../models/Shipment");
const Truck = require("../models/Truck");

/* =========================
   STATUS FLOW
========================= */
const STATUS_FLOW = ["Pending", "Optimized", "Booked", "In Transit"];

/* =========================
   CREATE SHIPMENT
========================= */
exports.createShipment = async (req, res) => {
  try {
    const shipment = await Shipment.create({
      destination: req.body.destination,
      weight: req.body.weight,
      volume: req.body.volume,
      boxes: req.body.boxes,
      deadline: req.body.deadline,
      status: "Pending",
    });

    res.status(201).json(shipment);
  } catch (err) {
    res.status(500).json({ message: "Failed to create shipment" });
  }
};

/* =========================
   GET ALL SHIPMENTS
========================= */
exports.getShipments = async (req, res) => {
  try {
    const shipments = await Shipment.find().sort({ createdAt: -1 });
    res.json(shipments);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch shipments" });
  }
};

/* =========================
   DELETE SHIPMENT
========================= */
exports.deleteShipment = async (req, res) => {
  try {
    await Shipment.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
};

/* =========================
   OPTIMIZE SHIPMENT
========================= */
exports.optimizeShipment = async (req, res) => {
  try {
    const shipment = await Shipment.findById(req.params.id);
    if (!shipment) {
      return res.status(404).json({ message: "Shipment not found" });
    }

    if (shipment.status !== "Pending") {
      return res
        .status(400)
        .json({ message: "Shipment already processed" });
    }

    const trucks = await Truck.find();
    const matches = [];

    for (const truck of trucks) {
      if (
        shipment.weight <= truck.maxWeight &&
        shipment.volume <= truck.maxVolume
      ) {
        const utilization = Math.round(
          Math.min(
            shipment.weight / truck.maxWeight,
            shipment.volume / truck.maxVolume
          ) * 100
        );

        matches.push({
          truck,
          utilization,
          co2SavedKg: Math.round(utilization * 0.25),
        });
      }
    }

    matches.sort((a, b) => b.utilization - a.utilization);

    shipment.status = "Optimized";
    await shipment.save();

    res.json({ success: true, matches });
  } catch (err) {
    res.status(500).json({ message: "Optimization failed" });
  }
};

/* =========================
   ADVANCE STATUS
========================= */
exports.advanceShipmentStatus = async (req, res) => {
  try {
    const shipment = await Shipment.findById(req.params.id);

    if (!shipment) {
      return res.status(404).json({ message: "Shipment not found" });
    }

    // 🚫 BLOCK Pending → Optimized here
    if (shipment.status === "Pending") {
      return res.status(400).json({
        message: "Shipment must be optimized before advancing",
      });
    }

    // Allowed flow ONLY after optimization
    const FLOW = ["Optimized", "Booked", "In Transit"];
    const index = FLOW.indexOf(shipment.status);

    if (index === -1 || index === FLOW.length - 1) {
      return res.status(400).json({
        message: "Shipment already in final state",
      });
    }

    shipment.status = FLOW[index + 1];
    await shipment.save();

    res.json({
      success: true,
      newStatus: shipment.status,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Status update failed" });
  }
};


/* =========================
   UPDATE SHIPMENT (EDIT)
========================= */
exports.updateShipment = async (req, res) => {
  try {
    const shipment = await Shipment.findById(req.params.id);
    if (!shipment) {
      return res.status(404).json({ message: "Shipment not found" });
    }

    // Disallow edit once shipped
    if (shipment.status === "In Transit") {
      return res.status(400).json({
        message: "Cannot edit shipment in transit",
      });
    }

    const { weight, volume, boxes, deadline } = req.body;

    if (weight !== undefined) shipment.weight = weight;
    if (volume !== undefined) shipment.volume = volume;
    if (boxes !== undefined) shipment.boxes = boxes;
    if (deadline !== undefined) shipment.deadline = deadline;

    await shipment.save();

    res.json({
      success: true,
      shipment,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Update failed" });
  }
};
