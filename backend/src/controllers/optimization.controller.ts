import { Request, Response } from "express";
import Truck from "../models/Trucks"; // FIX: No brackets because Trucks.ts uses 'export default'
import { Shipment } from "../models/Shipments"; // Brackets stay because Shipments.ts uses 'export const'

const EMISSION_FACTORS = {
  PICKUP: 0.20,
  VAN: 0.25,
  BOX: 0.50,
  SEMI: 0.90
};

export const matchTrucks = async (req: Request, res: Response) => {
  try {
    const { shipmentId } = req.body;
    const shipment = await Shipment.findById(shipmentId);
    if (!shipment) return res.status(404).json({ message: "Shipment not found" });

    const availableTrucks = await Truck.find({ status: "AVAILABLE" });

    const matches = availableTrucks.map(truck => {
      const utilization = (shipment.loadWeight / truck.capacity) * 100;
      const truckTypeKey = truck.type as keyof typeof EMISSION_FACTORS;
      const currentFactor = EMISSION_FACTORS[truckTypeKey] || 0.50;
      
      const co2Saved = Math.max(0, (EMISSION_FACTORS.SEMI - currentFactor) * shipment.distanceKm);

      let score = 100;
      if (truck.currentLocation === shipment.origin) score += 20;
      score += (utilization / 10);
      
      return {
        truckId: truck._id,
        type: truck.type,
        utilization: utilization.toFixed(2),
        co2SavingsKg: co2Saved.toFixed(2),
        estimatedCost: (truck.pricePerKm * shipment.distanceKm).toFixed(2),
        score: score.toFixed(0)
      };
    }).sort((a, b) => Number(b.score) - Number(a.score));

    res.status(200).json({ shipmentId, matches });
  } catch (error) {
    res.status(500).json({ message: "Optimization Engine Error", error });
  }
};

export const bookTruck = async (req: Request, res: Response) => {
    res.status(200).json({ message: "Booking success" });
};

export const seedDummyTrucks = async (req: Request, res: Response) => {
    res.status(200).json({ message: "Seed success" });
};