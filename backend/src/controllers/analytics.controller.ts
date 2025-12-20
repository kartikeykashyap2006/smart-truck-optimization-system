import { Request, Response } from "express";
import { Booking } from "../models/Booking";

export const getGlobalMetrics = async (req: Request, res: Response) => {
  try {
    const stats = await Booking.aggregate([
      { $match: { status: "DELIVERED" } },
      {
        $group: {
          _id: null,
          totalCO2Saved: { $sum: "$co2Saved" },
          totalSavings: { $sum: "$finalCost" },
          totalDistance: { $sum: "$distanceKm" },
          completedTrips: { $sum: 1 }
        }
      }
    ]);

    const result = stats[0] || { totalCO2Saved: 0, totalSavings: 0, totalDistance: 0, completedTrips: 0 };
    return res.status(200).json(result);
  } catch (error: any) {
    return res.status(500).json({ message: "Analytics Error", error: error.message });
  }
};