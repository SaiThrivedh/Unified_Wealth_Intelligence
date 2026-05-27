import { Request, Response } from "express";
import {
  fetchFundsDashboard,
  fetchFundsHoldings,
  fetchFundsTransactions,
  fetchFundsSips,
  fetchFundsSummary,
  fetchAllFundsHoldings,
  fetchAllFundsTransactions,
  fetchAllFundsSips,
  fetchAllFundsSummary
} from "../service/fundsService";

export const getFundsDashboard = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.user_id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const data = await fetchFundsDashboard(userId);
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getFundsHoldings = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.user_id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const data = await fetchFundsHoldings(userId);
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getFundsTransactions = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.user_id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const data = await fetchFundsTransactions(userId);
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getFundsSips = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.user_id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const data = await fetchFundsSips(userId);
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getFundsSummary = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.user_id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const data = await fetchFundsSummary(userId);
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

// ADMIN

export const getAllFundsHoldings = async (_req: Request, res: Response) => {
  try {
    const data = await fetchAllFundsHoldings();
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllFundsTransactions = async (_req: Request, res: Response) => {
  try {
    const data = await fetchAllFundsTransactions();
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllFundsSips = async (_req: Request, res: Response) => {
  try {
    const data = await fetchAllFundsSips();
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllFundsSummary = async (_req: Request, res: Response) => {
  try {
    const data = await fetchAllFundsSummary();
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};
