import { Router } from "express";
import {
  getEquityHoldings,
  getEquityTransactions,
  getEquityWatchlist,
  getEquitySummary,
  getEquityDashboard,
  getAllEquityHoldings,
  getAllEquityTransactions,
  getAllEquityWatchlist,
  getAllEquitySummary
} from "../controllers/equityController";

const router = Router();

// USER
router.get("/dashboard", getEquityDashboard);
router.get("/holdings", getEquityHoldings);
router.get("/transactions", getEquityTransactions);
router.get("/watchlist", getEquityWatchlist);
router.get("/summary", getEquitySummary);

// ADMIN
router.get("/admin/holdings", getAllEquityHoldings);
router.get("/admin/transactions", getAllEquityTransactions);
router.get("/admin/watchlist", getAllEquityWatchlist);
router.get("/admin/summary", getAllEquitySummary);

export default router;