import { Request, Response } from "express";
import mongoose from "mongoose";
import { Booking } from "../models/Booking";
import Truck from "../models/Trucks";
import { sendEmail } from "../utils/sendEmail"; // ✅ New Import

export const createBooking = async (req: any, res: Response) => {
  try {
    const { shipmentId, truckId, finalCost, co2Saved, utilization, distanceKm } = req.body;
    const truck = await Truck.findById(truckId);
    if (!truck) return res.status(404).json({ message: "Truck not found" });

    const newBooking = new Booking({
      shipmentId,
      truckId,
      dealerId: truck.dealerId,
      senderId: req.user?.id || "6946c8ac05c063664f722ca2",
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

    // ✅ NEW: Notify Dealer of Approval
    await sendEmail(
      "dealer@example.com", 
      "New Trip Approved", 
      `Booking ${booking._id} has been approved. Truck status: BUSY.`
    );
    
    return res.status(200).json({ message: "Trip Approved & Email Sent", booking });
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

    if (booking.status === "DELIVERED") {
      return res.status(400).json({ message: "Trip already delivered", booking });
    }

    booking.trackingProgress = Math.min(booking.trackingProgress + 20, 100);

    if (booking.trackingProgress >= 100) {
      booking.status = "DELIVERED";
      await Truck.findByIdAndUpdate(booking.truckId, { status: "AVAILABLE" });

      // ✅ NEW: Send Delivery Confirmation Summary
      await sendEmail(
        "warehouse@example.com",
        "Trip Delivered Successfully",
        `Summary for Trip ${booking._id}:\nDistance: ${booking.distanceKm}km\nCO2 Saved: ${booking.co2Saved}kg\nFinal Cost: $${booking.finalCost}`
      );
    } else {
      booking.status = "EN_ROUTE";
    }

    await booking.save();
    return res.status(200).json(booking);
  } catch (error: any) {
    return res.status(500).json({ message: "Tracking Error", error: error.message });
  }
};