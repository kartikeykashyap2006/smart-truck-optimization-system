import { Request, Response } from "express";
import mongoose from "mongoose";
import { Booking } from "../models/Booking";
import Truck from "../models/Trucks";

export const createBooking = async (req: any, res: Response) => {
  try {
    const { shipmentId, truckId, finalCost, co2Saved, utilization, distanceKm } = req.body;
    const truck = await Truck.findById(truckId);
    if (!truck) return res.status(404).json({ message: "Truck not found" });

    const newBooking = new Booking({
      shipmentId,
      truckId,
      dealerId: truck.dealerId,
      senderId: req.user?.id || "6946c8ac05c063664f722ca2", // Safety fallback
      finalCost,
      co2Saved,
      utilizationAtBooking: utilization,
      distanceKm
    });

    await newBooking.save();
    return res.status(201).json(newBooking);
  } catch (error: any) {
    return res.status(500).json({ message: "Booking Request Failed", error: error.message });
  }
};

export const approveBooking = async (req: any, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid booking ID format", received: id });
    }

    const booking = await Booking.findById(id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    booking.status = "APPROVED";
    await booking.save();

    await Truck.findByIdAndUpdate(booking.truckId, { status: "BUSY" });
    
    return res.status(200).json({ message: "Trip Approved", booking });
  } catch (error: any) {
    return res.status(500).json({ message: "Approval Failed", error: error.message });
  }
};

export const updateTracking = async (req: any, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid ID format for tracking", received: id });
    }

    const booking = await Booking.findById(id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    // FIX: If trip is already delivered, do not allow further tracking updates
    if (booking.status === "DELIVERED") {
      return res.status(400).json({ message: "Trip already delivered", booking });
    }

    // FIX: Cap the progress at 100 so it doesn't hit 200 again
    booking.trackingProgress = Math.min(booking.trackingProgress + 20, 100);

    // Auto-close trip logic once 100 is reached
    if (booking.trackingProgress >= 100) {
      booking.status = "DELIVERED";
      await Truck.findByIdAndUpdate(booking.truckId, { status: "AVAILABLE" });
    } else {
      booking.status = "EN_ROUTE";
    }

    await booking.save();
    return res.status(200).json(booking);
  } catch (error: any) {
    return res.status(500).json({ message: "Tracking Error", error: error.message });
  }
};