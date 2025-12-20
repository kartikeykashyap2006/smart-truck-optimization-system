import { Request, Response } from "express";
import { Shipment } from "../models/Shipments"; // Add curly braces {} to fix the Named Export error

// 1. CREATE: With Robust ID Check
export const createShipment = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const senderId = user.id || user._id || user.userId;

    if (!senderId) {
      return res.status(400).json({ message: "Auth Error: User ID not found" });
    }

    // Default status to 'PENDING' for the industry flow
    const newShipment = new Shipment({ 
      ...req.body, 
      senderId, 
      status: "PENDING" 
    });

    await newShipment.save();
    res.status(201).json(newShipment);
  } catch (error) {
    console.error("Create Error:", error);
    res.status(500).json({ message: "Failed to create shipment", error });
  }
};

// 2. READ: Get Dashboard List
export const getMyShipments = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const senderId = user.id || user._id || user.userId;
    const shipments = await Shipment.find({ senderId }).sort({ createdAt: -1 });
    res.status(200).json(shipments);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch shipments" });
  }
};

// 3. UPDATE: Status Flow (Pending -> Optimized -> Booked -> In Transit)
export const updateShipmentStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const updated = await Shipment.findByIdAndUpdate(id, { status }, { new: true });
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: "Status update failed" });
  }
};

// 4. DELETE: Clean up functionality
export const deleteShipment = async (req: Request, res: Response) => {
  try {
    await Shipment.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Shipment successfully deleted" });
  } catch (error) {
    res.status(500).json({ message: "Delete operation failed" });
  }
};

// 5. METRICS: Total Shipments & Optimization %
export const getDashboardMetrics = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const senderId = user.id || user._id || user.userId;

    const total = await Shipment.countDocuments({ senderId });
    const optimized = await Shipment.countDocuments({ 
      senderId, 
      status: { $in: ["OPTIMIZED", "BOOKED", "IN_TRANSIT"] } 
    });

    res.status(200).json({
      totalShipments: total,
      optimizationPercentage: total > 0 ? Math.round((optimized / total) * 100) : 0
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to calculate metrics" });
  }
};