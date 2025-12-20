const Shipment = require("../models/Shipment");
const Truck = require("../models/Truck");

/* =========================
   SIMPLE OPTIMIZATION SCORING
========================= */
function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

exports.optimizeShipment = async (req, res) => {
  try {
    const { shipmentId } = req.params;

    const shipment = await Shipment.findById(shipmentId);
    if (!shipment) return res.status(404).json({ message: "Shipment not found" });

    // only optimize if not already beyond optimized
    // (you can remove this restriction if you want re-optimizing)
    // if (shipment.status !== "Pending" && shipment.status !== "Optimized") {
    //   return res.status(400).json({ message: "Shipment cannot be optimized in this state" });
    // }

    const trucks = await Truck.find({ active: true });

    // filter trucks that can carry both weight and volume
    const feasible = trucks.filter((t) => {
      return shipment.weight <= t.maxWeightKg && shipment.volume <= t.maxVolumeM3;
    });

    if (feasible.length === 0) {
      return res.json({ shipmentId, matches: [] });
    }

    // Score trucks
    const matches = feasible.map((t) => {
      const weightUtil = (shipment.weight / t.maxWeightKg) * 100;
      const volumeUtil = (shipment.volume / t.maxVolumeM3) * 100;

      // utilization should consider both; take max as bottleneck
      const utilization = clamp(Math.round(Math.max(weightUtil, volumeUtil)), 0, 100);

      // route match (simple string match)
      const routes = (t.routes || []).map((r) => r.toLowerCase());
      const routeMatch = routes.includes(String(shipment.destination).toLowerCase()) ? 100 : 60;

      // cost score (lower is better)
      // we don't know distance; use a constant "demoDistance"
      const demoDistanceKm = 120;
      const estimatedCost = demoDistanceKm * (t.costPerKm || 20);

      // CO2 Saved: pretend optimization reduces empty-run by % (based on utilization)
      // baseline: 30% utilization typical; savings if utilization > 30%
      const baseUtil = 30;
      const better = Math.max(0, utilization - baseUtil) / 100;
      const co2SavedKg = Math.round(demoDistanceKm * (t.emissionKgCO2PerKm || 0.9) * better);

      // weighted score
      const score =
        utilization * 0.5 +
        routeMatch * 0.25 +
        clamp(100000 / (estimatedCost + 1), 0, 100) * 0.15 +
        clamp(co2SavedKg, 0, 100) * 0.10;

      return {
        truck: {
          _id: t._id,
          name: t.name,
          dealerName: t.dealerName,
          maxWeightKg: t.maxWeightKg,
          maxVolumeM3: t.maxVolumeM3,
          costPerKm: t.costPerKm,
        },
        utilization,
        routeMatch,
        estimatedCost,
        co2SavedKg,
        score: Math.round(score),
      };
    });

    // Sort best first, return top 5
    matches.sort((a, b) => b.score - a.score);
    const top = matches.slice(0, 5);

    // Update shipment status
    shipment.status = "Optimized";
    shipment.optimizedAt = new Date();
    await shipment.save();

    return res.json({ shipmentId, matches: top });
  } catch (err) {
    return res.status(500).json({ message: "Optimization failed" });
  }
};
