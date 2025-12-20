import { Schema, model, Document } from "mongoose";

export interface IShipment extends Document {
  senderId: Schema.Types.ObjectId;
  origin: string;
  destination: string;
  loadWeight: number;
  volume: number; // Added per task list
  typeOfGoods: "PERISHABLE" | "FRAGILE" | "GENERAL" | "ELECTRONICS"; // Added Electronics
  status: "PENDING" | "OPTIMIZED" | "BOOKED" | "IN_TRANSIT"; // Status flow
  deadline: Date; // Added per task list
  price: number;
}

const shipmentSchema = new Schema<IShipment>(
  {
    senderId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    origin: { type: String, required: true },
    destination: { type: String, required: true },
    loadWeight: { type: Number, required: true },
    volume: { type: Number, default: 0 },
    typeOfGoods: { 
      type: String, 
      enum: ["PERISHABLE", "FRAGILE", "GENERAL", "ELECTRONICS"], 
      required: true 
    },
    status: { 
      type: String, 
      enum: ["PENDING", "OPTIMIZED", "BOOKED", "IN_TRANSIT"], 
      default: "PENDING" 
    },
    deadline: { type: Date, default: Date.now },
    price: { type: Number, required: true },
  },
  { timestamps: true }
);

export default model<IShipment>("Shipment", shipmentSchema);