import express from "express";
import protect from "../middleware/authMiddleware.js";

import {
  getLoginHistory,
  deleteLoginHistory,
} from "../controllers/loginHistoryController.js";

const router = express.Router();

// Get Login History
router.get("/", protect, getLoginHistory);

// Delete One Login History Record
router.delete("/:id", protect, deleteLoginHistory);

export default router;