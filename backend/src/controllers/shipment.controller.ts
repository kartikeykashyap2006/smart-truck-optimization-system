import { Request, Response } from "express";
import { Shipment } from "../models/Shipments";
import { calculateDistanceKm } from "../utils/distance";

/* =========================================================
   1. CREATE SHIPMENT
========================================================= */
export const createShipment = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const senderId = user?.id || user?._id || user?.userId;

    if (!senderId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const { origin, destination, weight, volume, deadline } = req.body;

    if (!origin || !destination || !weight || !volume || !deadline) {
      return res.status(400).json({
        message: "Missing required shipment fields",
      });
    }

    const distanceKm = calculateDistanceKm(origin, destination);

    const shipment = new Shipment({
      senderId,
      origin,
      destination,
      loadWeight: weight,
      volume,
      typeOfGoods: "GENERAL",
      deadline: new Date(deadline),
      status: "PENDING",
      distanceKm,
    });

    await shipment.save();
    return res.status(201).json(shipment);
  } catch (error: any) {
    console.error("Create Shipment Error:", error);
    return res.status(500).json({
      message: "Failed to create shipment",
    });
  }
};

/* =========================================================
   2. GET SHIPMENTS (WAREHOUSE DASHBOARD)
========================================================= */
export const getMyShipments = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const senderId = user?.id || user?._id || user?.userId;

    if (!senderId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const shipments = await Shipment.find({ senderId }).sort({
      createdAt: -1,
    });

    return res.status(200).json(shipments);
  } catch (error) {
    console.error("Fetch Shipments Error:", error);
    return res.status(500).json({
      message: "Failed to fetch shipments",
    });
  }
};

/* =========================================================
   3. UPDATE SHIPMENT (EDIT DETAILS)
========================================================= */
export const updateShipment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { origin, destination, weight, volume, deadline } = req.body;

    if (!origin || !destination || !weight || !volume || !deadline) {
      return res.status(400).json({
        message: "Missing required shipment fields",
      });
    }

    const distanceKm = calculateDistanceKm(origin, destination);

    const updatedShipment = await Shipment.findByIdAndUpdate(
      id,
      {
        origin,
        destination,
        loadWeight: weight,
        volume,
        deadline: new Date(deadline),
        distanceKm,
      },
      { new: true }
    );

    if (!updatedShipment) {
      return res.status(404).json({
        message: "Shipment not found",
      });
    }

    return res.status(200).json(updatedShipment);
  } catch (error: any) {
    console.error("Update Shipment Error:", error);
    return res.status(500).json({
      message: "Failed to update shipment",
    });
  }
};

/* =========================================================
   4. UPDATE SHIPMENT STATUS
========================================================= */
export const updateShipmentStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        message: "Status is required",
      });
    }

    const updated = await Shipment.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({
        message: "Shipment not found",
      });
    }

    return res.status(200).json(updated);
  } catch (error) {
    console.error("Update Status Error:", error);
    return res.status(500).json({
      message: "Status update failed",
    });
  }
};

/* =========================================================
   5. DELETE SHIPMENT
========================================================= */
export const deleteShipment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const deleted = await Shipment.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({
        message: "Shipment not found",
      });
    }

    return res.status(200).json({
      message: "Shipment successfully deleted",
    });
  } catch (error) {
    console.error("Delete Shipment Error:", error);
    return res.status(500).json({
      message: "Delete operation failed",
    });
  }
};

/* =========================================================
   6. DASHBOARD METRICS
========================================================= */
export const getDashboardMetrics = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const senderId = user?.id || user?._id || user?.userId;

    if (!senderId) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const total = await Shipment.countDocuments({ senderId });

    const optimized = await Shipment.countDocuments({
      senderId,
      status: { $in: ["OPTIMIZED", "BOOKED", "IN_TRANSIT"] },
    });

    return res.status(200).json({
      totalShipments: total,
      optimizationPercentage:
        total > 0 ? Math.round((optimized / total) * 100) : 0,
    });
  } catch (error) {
    console.error("Metrics Error:", error);
    return res.status(500).json({
      message: "Failed to calculate metrics",
    });
  }
};
