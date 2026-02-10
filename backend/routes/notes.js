import express from "express";
import {
  createNote,
  getNotes,
  getNoteById,
  updateNote,
  deleteNote,
} from "../controllers/noteController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/create", protect, createNote);
router.get("/all", protect, getNotes);
router.get("/:id", protect, getNoteById);
router.put("/update/:id", protect, updateNote);
router.delete("/delete/:id", protect, deleteNote);

export default router;
