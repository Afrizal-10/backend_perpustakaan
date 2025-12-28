import express from "express";
import {
  sendMessage,
  getAllMessages,
  markAsRead,
  deletePesan,
} from "../controllers/contactController.js";
import {protect} from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", protect, sendMessage);

router.get("/", protect, getAllMessages);
router.put("/:id/read", protect, markAsRead);
router.delete("/:id", protect, deletePesan);

export default router;
