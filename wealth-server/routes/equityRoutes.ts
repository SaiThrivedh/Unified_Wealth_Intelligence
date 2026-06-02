import { Router } from "express";
import {
  getEquityDashboard,
  getEquityHoldings,
  getEquityTransactions,
  getEquityWatchlist,
  getEquitySummary,
  getAllEquityHoldings,
  getAllEquityTransactions,
  getAllEquityWatchlist,
  getAllEquitySummary
} from "../controllers/equityController";
import isAdmin from "../middleware/roleMiddleware";


const router = Router();


router.get("/dashboard", getEquityDashboard);
router.get("/holdings", getEquityHoldings);
router.get("/transactions", getEquityTransactions);
router.get("/watchlist", getEquityWatchlist);
router.get("/summary", getEquitySummary);


router.get("/admin/holdings",isAdmin, getAllEquityHoldings);
router.get("/admin/transactions",isAdmin, getAllEquityTransactions);
router.get("/admin/watchlist",isAdmin, getAllEquityWatchlist);
router.get("/admin/summary",isAdmin, getAllEquitySummary);

export default router;