import express from "express";
import {
  createSubcat,
  getAllSubcats,
  getSubcatById,
  updateSubcat,
  deleteSubcat,
} from "../controller/subcat.controller.js";
import { protectRoute, adminRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", getAllSubcats);
router.get("/:id", getSubcatById);
router.post("/", protectRoute, adminRoute, createSubcat);
router.put("/:id", protectRoute, adminRoute, updateSubcat);
router.delete("/:id", protectRoute, adminRoute, deleteSubcat);

export default router;
