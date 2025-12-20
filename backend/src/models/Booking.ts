import { Schema, model, Document } from "mongoose";

export interface IBooking extends Document {
  shipmentId: Schema.Types.ObjectId;
  truckId: Schema.Types.ObjectId;
  dealerId: Schema.Types.ObjectId; // Owner of the truck
  senderId: Schema.Types.ObjectId; // Creator of the shipment
  status: "PENDING" | "APPROVED" | "EN_ROUTE" | "DELIVERED" | "CANCELLED";
  finalCost: number;
  co2Saved: number;
  utilizationAtBooking: number;
  distanceKm: number;
  trackingProgress: number; // 0 to 100%
}

const BookingSchema = new Schema<IBooking>({
  shipmentId: { type: Schema.Types.ObjectId, ref: "Shipment", required: true },
  truckId: { type: Schema.Types.ObjectId, ref: "Truck", required: true },
  dealerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  senderId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  status: { 
    type: String, 
    enum: ["PENDING", "APPROVED", "EN_ROUTE", "DELIVERED", "CANCELLED"], 
    default: "PENDING" 
  },
  finalCost: { type: Number, required: true },
  co2Saved: { type: Number, required: true },
  utilizationAtBooking: { type: Number, required: true },
  distanceKm: { type: Number, required: true },
  trackingProgress: { type: Number, default: 0 }
}, { timestamps: true });

export const Booking = model<IBooking>("Booking", BookingSchema);