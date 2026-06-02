import { Router } from "express";
import {
  getFundsHoldings,
  getFundsTransactions,
  getFundsSips,
  getFundsSummary,
  getFundsDashboard,
  getAllFundsHoldings,
  getAllFundsTransactions,
  getAllFundsSips,
  getAllFundsSummary
} from "../controllers/fundsController";

const router = Router();

// USER
router.get("/dashboard", getFundsDashboard);
router.get("/holdings", getFundsHoldings);
router.get("/transactions", getFundsTransactions);
router.get("/sips", getFundsSips);
router.get("/summary", getFundsSummary);

// ADMIN
router.get("/admin/holdings", getAllFundsHoldings);
router.get("/admin/transactions", getAllFundsTransactions);
router.get("/admin/sips", getAllFundsSips);
router.get("/admin/summary", getAllFundsSummary);

export default router;
