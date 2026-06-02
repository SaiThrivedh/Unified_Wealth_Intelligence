import { Response } from "express";
import {
  getHoldings,
  getTransactions,
  getWatchlist,
  getSummary,
  getAllHoldings,
  getAllTransactions,
  getAllWatchlist,
  getAllSummary,
  getAllByUserId
} from "../service/equityService";
import { AuthRequest } from "../types";

export const getEquityHoldings = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    if (!userId) return res.status(400).json({ message: "User ID missing" });

    const data = await getHoldings(userId);
    return res.status(200).json(data);
  } catch (error) {
    console.error("Equity Holdings Error:", error);
    return res.status(500).json({ message: "Failed to fetch equity holdings" });
  }
};

export const getEquityTransactions = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    if (!userId) return res.status(400).json({ message: "User ID missing" });

    const data = await getTransactions(userId);
    return res.status(200).json(data);
  } catch (error) {
    console.error("Equity Transactions Error:", error);
    return res.status(500).json({ message: "Failed to fetch transactions" });
  }
};

export const getEquityWatchlist = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    if (!userId) return res.status(400).json({ message: "User ID missing" });

    const data = await getWatchlist(userId);
    return res.status(200).json(data);
  } catch (error) {
    console.error("Equity Watchlist Error:", error);
    return res.status(500).json({ message: "Failed to fetch watchlist" });
  }
};

export const getEquitySummary = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    if (!userId) return res.status(400).json({ message: "User ID missing" });

    const data = await getSummary(userId);
    return res.status(200).json(data);
  } catch (error) {
    console.error("Equity Summary Error:", error);
    return res.status(500).json({ message: "Failed to fetch summary" });
  }
};

export const getEquityDashboard = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.headers["x-user-id"] as string;
    if (!userId) return res.status(400).json({ message: "User ID missing" });

    const data = await getAllByUserId(userId);
    return res.status(200).json(data);
  } catch (error) {
    console.error("Equity Dashboard Error:", error);
    return res.status(500).json({ message: "Failed to fetch dashboard" });
  }
};

export const getAllEquityHoldings = async (_req: AuthRequest, res: Response) => {
  try {
    const data = await getAllHoldings();
    return res.status(200).json(data);
  } catch (error) {
    console.error("All Equity Holdings Error:", error);
    return res.status(500).json({ message: "Failed to fetch all holdings" });
  }
};

export const getAllEquityTransactions = async (_req: AuthRequest, res: Response) => {
  try {
    const data = await getAllTransactions();
    return res.status(200).json(data);
  } catch (error) {
    console.error("All Equity Transactions Error:", error);
    return res.status(500).json({ message: "Failed to fetch all transactions" });
  }
};

export const getAllEquityWatchlist = async (_req: AuthRequest, res: Response) => {
  try {
    const data = await getAllWatchlist();
    return res.status(200).json(data);
  } catch (error) {
    console.error("All Equity Watchlist Error:", error);
    return res.status(500).json({ message: "Failed to fetch all watchlist" });
  }
};

export const getAllEquitySummary = async (_req: AuthRequest, res: Response) => {
  try {
    const data = await getAllSummary();
    return res.status(200).json(data);
  } catch (error) {
    console.error("All Equity Summary Error:", error);
    return res.status(500).json({ message: "Failed to fetch all summary" });
  }
};