import { Response } from "express";
import {
  getHoldings,
  getTransactions,
  getSips,
  getSummary,
  getAllByUserId,
  getAllHoldings,
  getAllTransactions,
  getAllSips,
  getAllSummary
} from "../service/fundsService";
import { AuthRequest } from "../types";

export const getFundsHoldings = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    if (!userId) return res.status(400).json({ message: "User ID missing" });

    const data = await getHoldings(userId);
    return res.status(200).json(data);
  } catch (error) {
    console.error("Funds Holdings Error:", error);
    return res.status(500).json({ message: "Failed to fetch funds holdings" });
  }
};

export const getFundsTransactions = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    if (!userId) return res.status(400).json({ message: "User ID missing" });

    const data = await getTransactions(userId);
    return res.status(200).json(data);
  } catch (error) {
    console.error("Funds Transactions Error:", error);
    return res.status(500).json({ message: "Failed to fetch funds transactions" });
  }
};

export const getFundsSips = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    if (!userId) return res.status(400).json({ message: "User ID missing" });

    const data = await getSips(userId);
    return res.status(200).json(data);
  } catch (error) {
    console.error("Funds Sips Error:", error);
    return res.status(500).json({ message: "Failed to fetch funds sips" });
  }
};

export const getFundsSummary = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    if (!userId) return res.status(400).json({ message: "User ID missing" });

    const data = await getSummary(userId);
    return res.status(200).json(data);
  } catch (error) {
    console.error("Funds Summary Error:", error);
    return res.status(500).json({ message: "Failed to fetch funds summary" });
  }
};

export const getFundsDashboard = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    if (!userId) return res.status(400).json({ message: "User ID missing" });

    const data = await getAllByUserId(userId);
    return res.status(200).json(data);
  } catch (error) {
    console.error("Funds Dashboard Error:", error);
    return res.status(500).json({ message: "Failed to fetch funds dashboard" });
  }
};

export const getAllFundsHoldings = async (_req: AuthRequest, res: Response) => {
  try {
    const data = await getAllHoldings();
    return res.status(200).json(data);
  } catch (error) {
    console.error("All Funds Holdings Error:", error);
    return res.status(500).json({ message: "Failed to fetch all holdings" });
  }
};

export const getAllFundsTransactions = async (_req: AuthRequest, res: Response) => {
  try {
    const data = await getAllTransactions();
    return res.status(200).json(data);
  } catch (error) {
    console.error("All Funds Transactions Error:", error);
    return res.status(500).json({ message: "Failed to fetch all transactions" });
  }
};

export const getAllFundsSips = async (_req: AuthRequest, res: Response) => {
  try {
    const data = await getAllSips();
    return res.status(200).json(data);
  } catch (error) {
    console.error("All Funds Sips Error:", error);
    return res.status(500).json({ message: "Failed to fetch all sips" });
  }
};

export const getAllFundsSummary = async (_req: AuthRequest, res: Response) => {
  try {
    const data = await getAllSummary();
    return res.status(200).json(data);
  } catch (error) {
    console.error("All Funds Summary Error:", error);
    return res.status(500).json({ message: "Failed to fetch all summaries" });
  }
};
