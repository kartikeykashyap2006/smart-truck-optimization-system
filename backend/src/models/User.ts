import { Schema, model } from "mongoose";

export interface IUser {
  name: string;
  email: string;
  password: string;
  role: "WAREHOUSE_MANAGER" | "DEALER" | "ADMIN";

  companyName?: string;
  managerName?: string;
  location?: string;

  truckTypes?: string[];
  serviceAreas?: string[];
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["WAREHOUSE_MANAGER", "DEALER", "ADMIN"],
      required: true,
    },

    companyName: String,
    managerName: String,
    location: String,

    truckTypes: [String],
    serviceAreas: [String],
  },
  { timestamps: true }
);

export const User = model<IUser>("User", userSchema);
