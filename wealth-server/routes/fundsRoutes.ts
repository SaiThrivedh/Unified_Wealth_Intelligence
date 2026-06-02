import { Router } from "express";
import {
  getFundsDashboard,
  getFundsHoldings,
  getFundsTransactions,
  getFundsSips,
  getFundsSummary,
  getAllFundsHoldings,
  getAllFundsTransactions,
  getAllFundsSips,
  getAllFundsSummary
} from "../controllers/fundsController";
import isAdmin from "../middleware/roleMiddleware";

const router = Router();

// USER
router.get("/dashboard", getFundsDashboard);
router.get("/holdings", getFundsHoldings);
router.get("/transactions", getFundsTransactions);
router.get("/sips", getFundsSips);
router.get("/summary", getFundsSummary);

// ADMIN
router.get("/admin/holdings",isAdmin, getAllFundsHoldings);
router.get("/admin/transactions",isAdmin, getAllFundsTransactions);
router.get("/admin/sips",isAdmin, getAllFundsSips);
router.get("/admin/summary",isAdmin, getAllFundsSummary);

export default router;
