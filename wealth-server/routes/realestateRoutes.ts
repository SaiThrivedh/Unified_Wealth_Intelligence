import { Router } from "express";
import {
  getRealEstateDashboard,
  getRealEstateHoldings,
  getRealEstateRentals,
  getRealEstateTransactions,
  getRealEstateSummary,
  getAllRealEstateHoldings,
  getAllRealEstateRentals,
  getAllRealEstateTransactions,
  getAllRealEstateSummary
} from "../controllers/realestateController";
import isAdmin from "../middleware/roleMiddleware";

const router = Router();

// USER
router.get("/dashboard",  getRealEstateDashboard);
router.get("/holdings", getRealEstateHoldings);
router.get("/rentals", getRealEstateRentals);
router.get("/transactions",  getRealEstateTransactions);
router.get("/summary", getRealEstateSummary);

// ADMIN
router.get("/admin/holdings", isAdmin, getAllRealEstateHoldings);
router.get("/admin/rentals",isAdmin,  getAllRealEstateRentals);
router.get("/admin/transactions",isAdmin,  getAllRealEstateTransactions);
router.get("/admin/summary",isAdmin,  getAllRealEstateSummary);

export default router;