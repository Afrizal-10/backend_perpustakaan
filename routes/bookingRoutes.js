import express from "express";
import {
  createBooking,
  getMyBookings,
  getBookingById,
  approveBooking,
  getAllBookings,
  deleteBooking,
  rejectBooking,
} from "../controllers/bookingController.js";

import {protect} from "../middlewares/authMiddleware.js";
import {isAdmin} from "../middlewares/roleMiddleware.js";

const router = express.Router();

// USER
router.post("/:bookId", protect, createBooking);
router.get("/me", protect, getMyBookings);
router.get("/:id", protect, getBookingById);

// ADMIN
router.put("/:id/approve", protect, isAdmin, approveBooking);
router.put("/:id/reject", protect, isAdmin, rejectBooking);
router.get("/", protect, isAdmin, getAllBookings);
router.delete("/:id", protect, isAdmin, deleteBooking);

export default router;
