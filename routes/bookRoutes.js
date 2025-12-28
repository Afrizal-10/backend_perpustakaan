import express from "express";
import {
  createBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook,
  getBooksCount,
} from "../controllers/bookController.js";

import {protect} from "../middlewares/authMiddleware.js";
import {isAdmin} from "../middlewares/roleMiddleware.js";
import {upload} from "../middlewares/uploadMiddleware.js";

const router = express.Router();

router.get("/", getBooks);
router.get("/count", getBooksCount);
router.get("/:id", getBookById);

router.post("/", protect, isAdmin, upload.single("cover"), createBook);
router.put("/:id", protect, isAdmin, upload.single("cover"), updateBook);
router.delete("/:id", protect, isAdmin, deleteBook);

export default router;
