import {Request, Response } from "express";

import {
  fetchEquityDashboard,
  fetchEquityHoldings,
  fetchEquityTransactions,
  fetchEquityWatchlist,
  fetchEquitySummary,
  fetchAllEquityHoldings,
  fetchAllEquityTransactions,
  fetchAllEquityWatchlist,
  fetchAllEquitySummary
} from "../service/equityService";

export const getEquityDashboard = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.user_id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const data = await fetchEquityDashboard(userId);
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getEquityHoldings = async (req: Request, res: Response) => {
  try {
    
    const userId = req.user?.user_id;;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const data = await fetchEquityHoldings(userId);
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getEquityTransactions = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.user_id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const data = await fetchEquityTransactions(userId);
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getEquityWatchlist = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.user_id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const data = await fetchEquityWatchlist(userId);
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getEquitySummary = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.user_id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const data = await fetchEquitySummary(userId);
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

// ADMIN

export const getAllEquityHoldings = async (_req: Request, res: Response) => {
  try {
    const data = await fetchAllEquityHoldings();
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllEquityTransactions = async (_req: Request, res: Response) => {
  try {
    const data = await fetchAllEquityTransactions();
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllEquityWatchlist = async (_req: Request, res: Response) => {
  try {
    const data = await fetchAllEquityWatchlist();
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllEquitySummary = async (_req: Request, res: Response) => {
  try {
    const data = await fetchAllEquitySummary();
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};