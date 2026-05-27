import { Response } from "express";
import {
  getHoldings,
  getRentals,
  getTransactions,
  getSummary,
  getAllHoldings,
  getAllRentals,
  getAllTransactions,
  getAllSummary,
  getAllByUserId
} from "../service/realestateService";
import { AuthRequest } from "../types";

export const getRealEstateHoldings = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    if (!userId) return res.status(400).json({ message: "User ID missing" });

    const data = await getHoldings(userId);
    return res.status(200).json(data);
  } catch (error) {
    console.error("RE Holdings Error:", error);
    return res.status(500).json({ message: "Failed to fetch real estate holdings" });
  }
};

export const getRealEstateRentals = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    if (!userId) return res.status(400).json({ message: "User ID missing" });

    const data = await getRentals(userId);
    return res.status(200).json(data);
  } catch (error) {
    console.error("RE Rentals Error:", error);
    return res.status(500).json({ message: "Failed to fetch rentals" });
  }
};

export const getRealEstateTransactions = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    if (!userId) return res.status(400).json({ message: "User ID missing" });

    const data = await getTransactions(userId);
    return res.status(200).json(data);
  } catch (error) {
    console.error("RE Transactions Error:", error);
    return res.status(500).json({ message: "Failed to fetch transactions" });
  }
};

export const getRealEstateSummary = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    if (!userId) return res.status(400).json({ message: "User ID missing" });

    const data = await getSummary(userId);
    return res.status(200).json(data);
  } catch (error) {
    console.error("RE Summary Error:", error);
    return res.status(500).json({ message: "Failed to fetch summary" });
  }
};

export const getRealEstateDashboard = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    if (!userId) return res.status(400).json({ message: "User ID missing" });

    const data = await getAllByUserId(userId);
    return res.status(200).json(data);
  } catch (error) {
    console.error("RE Dashboard Error:", error);
    return res.status(500).json({ message: "Failed to fetch dashboard" });
  }
};

export const getAllRealEstateHoldings = async (_req: AuthRequest, res: Response) => {
  try {
    const data = await getAllHoldings();
    return res.status(200).json(data);
  } catch (error) {
    console.error("All RE Holdings Error:", error);
    return res.status(500).json({ message: "Failed to fetch all holdings" });
  }
};

export const getAllRealEstateRentals = async (_req: AuthRequest, res: Response) => {
  try {
    const data = await getAllRentals();
    return res.status(200).json(data);
  } catch (error) {
    console.error("All RE Rentals Error:", error);
    return res.status(500).json({ message: "Failed to fetch rentals" });
  }
};

export const getAllRealEstateTransactions = async (_req: AuthRequest, res: Response) => {
  try {
    const data = await getAllTransactions();
    return res.status(200).json(data);
  } catch (error) {
    console.error("All RE Transactions Error:", error);
    return res.status(500).json({ message: "Failed to fetch transactions" });
  }
};

export const getAllRealEstateSummary = async (_req: AuthRequest, res: Response) => {
  try {
    const data = await getAllSummary();
    return res.status(200).json(data);
  } catch (error) {
    console.error("All RE Summary Error:", error);
    return res.status(500).json({ message: "Failed to fetch summary" });
  }
};