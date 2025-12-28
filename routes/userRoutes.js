import express from "express";
import {
  getAllUsers,
  getusersCount,
  getUserById,
  updateUser,
  deleteUser,
  getMyProfile,
} from "../controllers/userController.js";

import {protect} from "../middlewares/authMiddleware.js";
import {isAdmin} from "../middlewares/roleMiddleware.js";

const router = express.Router();

router.get("/me", protect, getMyProfile);

router.get("/", protect, isAdmin, getAllUsers);
router.get("/count", protect, isAdmin, getusersCount);
router.get("/:id", protect, isAdmin, getUserById);
router.put("/:id", protect, isAdmin, updateUser);
router.delete("/:id", protect, isAdmin, deleteUser);

export default router;
