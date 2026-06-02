import { Router } from "express";
import {
  getRealEstateHoldings,
  getRealEstateRentals,
  getRealEstateTransactions,
  getRealEstateSummary,
  getRealEstateDashboard,
  getAllRealEstateHoldings,
  getAllRealEstateRentals,
  getAllRealEstateTransactions,
  getAllRealEstateSummary
} from "../controllers/realestateController";

const router = Router();

// USER
router.get("/dashboard", getRealEstateDashboard);
router.get("/holdings", getRealEstateHoldings);
router.get("/rentals", getRealEstateRentals);
router.get("/transactions", getRealEstateTransactions);
router.get("/summary", getRealEstateSummary);

// ADMIN
router.get("/admin/holdings", getAllRealEstateHoldings);
router.get("/admin/rentals", getAllRealEstateRentals);
router.get("/admin/transactions", getAllRealEstateTransactions);
router.get("/admin/summary", getAllRealEstateSummary);

export default router;