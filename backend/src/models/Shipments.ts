import { Schema, model, Document } from "mongoose";

export interface IShipment extends Document {
  senderId: Schema.Types.ObjectId;
  origin: string;
  destination: string;
  loadWeight: number; // Tons
  typeOfGoods: "PERISHABLE" | "FRAGILE" | "GENERAL";
  status: "PENDING" | "ASSIGNED" | "IN_TRANSIT" | "DELIVERED";
  price: number;
  createdAt: Date;
}

const shipmentSchema = new Schema<IShipment>(
  {
    senderId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    origin: { type: String, required: true },
    destination: { type: String, required: true },
    loadWeight: { type: Number, required: true },
    typeOfGoods: { 
      type: String, 
      enum: ["PERISHABLE", "FRAGILE", "GENERAL"], 
      default: "GENERAL" 
    },
    status: { 
      type: String, 
      enum: ["PENDING", "ASSIGNED", "IN_TRANSIT", "DELIVERED"], 
      default: "PENDING" 
    },
    price: { type: Number, required: true },
  },
  { timestamps: true }
);

export default model<IShipment>("Shipment", shipmentSchema);