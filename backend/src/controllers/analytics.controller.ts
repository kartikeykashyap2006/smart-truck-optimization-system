import { Request, Response } from "express";
import { Parser } from "json2csv"; // Required for the export logic
import { Booking } from "../models/Booking";

// 1. Updated Metrics Function (Renamed to match routes)
export const getImpactMetrics = async (req: Request, res: Response) => {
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

    const result = stats[0] || { 
      totalCO2Saved: 0, 
      totalSavings: 0, 
      totalDistance: 0, 
      completedTrips: 0 
    };
    return res.status(200).json(result);
  } catch (error: any) {
    return res.status(500).json({ message: "Analytics Error", error: error.message });
  }
};

// 2. CSV Export Function
export const exportImpactCSV = async (req: Request, res: Response) => {
  try {
    const bookings = await Booking.find({ status: "DELIVERED" }).lean();
    
    if (bookings.length === 0) {
      return res.status(404).json({ message: "No delivered trips found to export" });
    }

    const fields = ["shipmentId", "finalCost", "co2Saved", "distanceKm", "updatedAt"];
    const json2csvParser = new Parser({ fields });
    const csv = json2csvParser.parse(bookings);

    res.header("Content-Type", "text/csv");
    res.attachment("impact_report.csv");
    return res.status(200).send(csv);
  } catch (error: any) {
    return res.status(500).json({ message: "Export failed", error: error.message });
  }
};