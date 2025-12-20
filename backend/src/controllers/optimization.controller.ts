import { Request, Response } from "express";
import Shipment from "../models/Shipments";
import Truck from "../models/Trucks";

// 1. Core Logic: Find best trucks with industrial metrics (CO2 & Utilization)
export const findBestTrucks = async (req: Request, res: Response) => {
  try {
    const { shipmentId } = req.body;
    const shipment = await Shipment.findById(shipmentId);
    if (!shipment) return res.status(404).json({ message: "Shipment not found" });

    const availableTrucks = await Truck.find({
      status: "AVAILABLE",
      capacity: { $gte: shipment.loadWeight },
    });

    const matches = availableTrucks.map((truck) => {
      let score = 100;
      // Industrial Weighted Scoring
      score -= (truck.pricePerKm / 5); 
      if (truck.currentLocation.toLowerCase() === shipment.origin.toLowerCase()) score += 20;

      // Compute Industry Metrics
      const utilization = Math.round((shipment.loadWeight / truck.capacity) * 100);
      const co2Factor = 0.4; // Industry avg kg/km
      const co2Savings = Math.round((truck.capacity - shipment.loadWeight) * co2Factor);

      return {
        truck,
        score: Math.max(0, Math.round(score)),
        utilization,
        co2SavingsKg: co2Savings,
        estimatedCost: truck.pricePerKm * 150 // Standard trip avg
      };
    });

    res.status(200).json({ matches: matches.sort((a, b) => b.score - a.score) });
  } catch (error) {
    res.status(500).json({ message: "Optimization engine error" });
  }
};

// 2. Action: Book This Truck (Updates statuses for both models)
export const bookTruck = async (req: Request, res: Response) => {
  try {
    const { shipmentId, truckId } = req.body;
    await Shipment.findByIdAndUpdate(shipmentId, { status: "BOOKED" });
    await Truck.findByIdAndUpdate(truckId, { status: "BUSY" });
    res.status(200).json({ message: "Truck Booked Successfully" });
  } catch (error) {
    res.status(500).json({ message: "Booking failed" });
  }
};

// 3. Setup: Restored Seed Function (Keeps your routes working)
export const seedDummyTrucks = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const dealerId = user.id || user._id || user.userId;

    await Truck.deleteMany({ dealerId }); // Clean start for industry demo
    await Truck.create([
      { dealerId, type: "PICKUP", capacity: 1.5, currentLocation: "Mumbai", pricePerKm: 15, status: "AVAILABLE" },
      { dealerId, type: "BOX", capacity: 5.0, currentLocation: "Delhi", pricePerKm: 45, status: "AVAILABLE" },
      { dealerId, type: "SEMI", capacity: 15.0, currentLocation: "Pune", pricePerKm: 85, status: "AVAILABLE" }
    ]);
    res.json({ message: "Production-ready test fleet initialized" });
  } catch (error) {
    res.status(500).json({ message: "Seeding failed" });
  }
};