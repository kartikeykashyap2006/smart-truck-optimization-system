import { Request, Response } from "express";
import Shipment from "../models/Shipments";

// 1. Create Shipment (POST)
export const createShipment = async (req: Request, res: Response) => {
  try {
    const senderId = (req as any).user.id; // From Auth Middleware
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
    res.status(500).json({ message: "Failed to create shipment", error });
  }
};

// 2. Get All Shipments for Dashboard (GET)
export const getMyShipments = async (req: Request, res: Response) => {
  try {
    const senderId = (req as any).user.id;
    // Return newest first
    const shipments = await Shipment.find({ senderId }).sort({ createdAt: -1 });
    res.status(200).json(shipments);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch shipments", error });
  }
};