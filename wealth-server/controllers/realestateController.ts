import { Request, Response } from "express";
import {
  fetchRealEstateDashboard,
  fetchRealEstateHoldings,
  fetchRealEstateRentals,
  fetchRealEstateTransactions,
  fetchRealEstateSummary,
  fetchAllRealEstateHoldings,
  fetchAllRealEstateRentals,
  fetchAllRealEstateTransactions,
  fetchAllRealEstateSummary
} from "../service/realestateService";

export const getRealEstateDashboard = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.user_id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const data = await fetchRealEstateDashboard(userId);
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getRealEstateHoldings = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.user_id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const data = await fetchRealEstateHoldings(userId);
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getRealEstateRentals = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.user_id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const data = await fetchRealEstateRentals(userId);
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getRealEstateTransactions = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.user_id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const data = await fetchRealEstateTransactions(userId);
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getRealEstateSummary = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.user_id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const data = await fetchRealEstateSummary(userId);
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

// ADMIN

export const getAllRealEstateHoldings = async (_req: Request, res: Response) => {
  try {
    const data = await fetchAllRealEstateHoldings();
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllRealEstateRentals = async (_req: Request, res: Response) => {
  try {
    const data = await fetchAllRealEstateRentals();
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllRealEstateTransactions = async (_req: Request, res: Response) => {
  try {
    const data = await fetchAllRealEstateTransactions();
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllRealEstateSummary = async (_req: Request, res: Response) => {
  try {
    const data = await fetchAllRealEstateSummary();
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};