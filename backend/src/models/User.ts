import { Schema, model, Document } from "mongoose";

export interface IUser {
  name: string;
  email: string;
  password: string;
  role: "WAREHOUSE" | "DEALER" | "ADMIN";

  // Warehouse
  companyName?: string;
  managerName?: string;
  location?: string;

  // Dealer
  truckTypes?: string[];
  serviceAreas?: string[];
}

export interface UserDocument extends IUser, Document {}

const userSchema = new Schema<UserDocument>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["WAREHOUSE", "DEALER", "ADMIN"],
      required: true,
    },

    // Warehouse
    companyName: String,
    managerName: String,
    location: String,

    // Dealer
    truckTypes: [String],
    serviceAreas: [String],
  },
  { timestamps: true }
);

export default model<UserDocument>("User", userSchema);
