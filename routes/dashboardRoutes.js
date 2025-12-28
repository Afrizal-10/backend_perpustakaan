import express from "express";
import {protect} from "../middlewares/authMiddleware.js";
import {isAdmin} from "../middlewares/roleMiddleware.js";
import {
  getDashboardStats,
  getActiveBorrows,
} from "../controllers/dashboardController.js";

const router = express.Router();

router.get("/stats", protect, isAdmin, getDashboardStats);
router.get("/borrows", protect, isAdmin, getActiveBorrows);

export default router;
