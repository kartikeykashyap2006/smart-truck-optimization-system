import { Schema, model, Document } from "mongoose";

export interface ITruck extends Document {
  dealerId: Schema.Types.ObjectId; 
  type: "PICKUP" | "BOX" | "SEMI" | "VAN";
  capacity: number; // in Tons
  currentLocation: string; // e.g., "Delhi"
  status: "AVAILABLE" | "BUSY" | "MAINTENANCE";
  pricePerKm: number;
}

const truckSchema = new Schema<ITruck>(
  {
    dealerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, required: true },
    capacity: { type: Number, required: true },
    currentLocation: { type: String, required: true },
    status: { type: String, enum: ["AVAILABLE", "BUSY", "MAINTENANCE"], default: "AVAILABLE" },
    pricePerKm: { type: Number, required: true },
  },
  { timestamps: true }
);

export default model<ITruck>("Truck", truckSchema);