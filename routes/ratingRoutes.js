import express from "express";
import {protect} from "../middlewares/authMiddleware.js";
import {
  addOrUpdateRating,
  getRatingsByBook,
  getUserRatingByBook,
} from "../controllers/ratingController.js";

const router = express.Router();

router.post("/", protect, addOrUpdateRating);
router.get("/book/:bookId", getRatingsByBook);
router.get("/user/:bookId", protect, getUserRatingByBook);

export default router;
