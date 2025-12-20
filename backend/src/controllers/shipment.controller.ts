import { Request, Response } from "express";
import Shipment from "../models/Shipments"; // Ensure this matches your file name

// 1. Create Shipment (POST)
export const createShipment = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    
    // Robust ID check: Works for 'id', '_id', or 'userId'
    const senderId = user.id || user._id || user.userId;

    if (!senderId) {
      return res.status(400).json({ message: "Could not find User ID in token" });
    }

    const { origin, destination, loadWeight, typeOfGoods, price } = req.body;

    const newShipment = new Shipment({
      senderId,
      origin,
      destination,
      loadWeight,
      typeOfGoods,
      price,
    });

    await newShipment.save();
    res.status(201).json({ message: "Shipment created!", shipment: newShipment });
  } catch (error) {
    console.error("Create Shipment Error:", error);
    res.status(500).json({ message: "Failed to create shipment", error });
  }
};

// 2. Get All Shipments (GET)
export const getMyShipments = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const senderId = user.id || user._id || user.userId;

    const shipments = await Shipment.find({ senderId }).sort({ createdAt: -1 });
    res.status(200).json(shipments);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch shipments", error });
  }
};