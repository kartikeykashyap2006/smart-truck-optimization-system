import { Request, Response } from "express";

export const calculateTruckFit = async (req: Request, res: Response) => {
  try {
    const { boxes } = req.body;

    if (!boxes || !Array.isArray(boxes)) {
      return res.status(400).json({ message: "Invalid input" });
    }

    let totalVolume = 0;
    let totalWeight = 0;

    boxes.forEach((box: any) => {
      const vol = box.length * box.width * box.height * box.count;
      totalVolume += vol;
      totalWeight += box.weight * box.count;
    });

    let bestTruck = "Pickup Truck";
    let price = 2000;

    if (totalWeight > 800 || totalVolume > 200) {
      bestTruck = "Tata Ace";
      price = 4500;
    }
    if (totalWeight > 1500 || totalVolume > 500) {
      bestTruck = "Eicher Pro";
      price = 8000;
    }

    res.status(200).json({
      recommendedTruck: bestTruck,
      totalVolume,
      totalWeight,
      estimatedPrice: price,
    });
  } catch (error) {
    res.status(500).json({ message: "Calculation failed", error });
  }
};