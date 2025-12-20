import { Request, Response } from "express";

export const calculateTruckFit = async (req: Request, res: Response) => {
  try {
    const { boxes } = req.body;
    if (!boxes || !Array.isArray(boxes)) return res.status(400).json({ message: "Invalid input" });

    let totalVolume = 0;
    let totalWeight = 0;

    boxes.forEach((box: any) => {
      const vol = (box.length * box.width * box.height) * box.count;
      totalVolume += vol;
      totalWeight += box.weight * box.count;
    });

    const truckTypes = [
      { name: "Pickup", volCap: 200, weightCap: 800, basePrice: 2000, co2Factor: 0.5 },
      { name: "Tata Ace", volCap: 500, weightCap: 1500, basePrice: 4500, co2Factor: 0.8 },
      { name: "Eicher Pro", volCap: 1200, weightCap: 5000, basePrice: 9000, co2Factor: 1.2 }
    ];

    const fit = truckTypes.find(t => t.volCap >= totalVolume && t.weightCap >= totalWeight) || truckTypes[2];

    const utilization = Math.round((totalVolume / fit.volCap) * 100);
    const co2Saved = Math.round((fit.volCap - totalVolume) * fit.co2Factor); 

    res.status(200).json({
      recommendedTruck: fit.name,
      utilizationPercentage: utilization,
      estimatedPrice: fit.basePrice,
      co2SavingsKg: co2Saved,
      totalVolume,
      totalWeight
    });
  } catch (error) {
    res.status(500).json({ message: "Calculation failed" });
  }
};