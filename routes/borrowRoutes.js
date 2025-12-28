import express from "express";
import {protect} from "../middlewares/authMiddleware.js";
import {isAdmin} from "../middlewares/roleMiddleware.js";
import {
  getMyBorrows,
  returnBook,
  getAllBorrows,
  deleteBorrow,
  getBorrowHistory,
} from "../controllers/borrowController.js";

const router = express.Router();

// USER
router.get("/me", protect, getMyBorrows);
router.put("/:borrowId/return", protect, returnBook);
// ADMIN - RIWAYAT
router.get("/history", protect, isAdmin, getBorrowHistory);
router.delete("/:id", protect, isAdmin, deleteBorrow);

// ADMIN
router.get("/", protect, isAdmin, getAllBorrows);

export default router;
